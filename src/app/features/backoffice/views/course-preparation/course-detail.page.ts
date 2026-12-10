import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiService } from '@/core/services/api.service';

interface ApiItem<T> { data: T; }
interface ApiPage<T> { data: T[]; }
interface Demande {
  id: number;
  reference?: string | null;
  motif?: string | null;
  statut?: string | null;
  created_at?: string | null;
  demandeur?: { nom?: string | null; prenom?: string | null } | null;
  employes?: Array<{ nom?: string | null; prenom?: string | null; fonction?: string | null }>;
}
interface Arret { ordre?: number; lieu?: string; heure_prevue?: string; demande_id?: number; }
interface Course {
  id: number; statut_execution?: string; lock_version?: number; version_preparation?: number;
  demande_ids?: number[]; chauffeur_id?: number | null; vehicule_id?: number | null;
  chauffeur?: Chauffeur | null; vehicule?: Vehicule | null;
  current_preparation?: { chauffeur?: Chauffeur | null; vehicule?: Vehicule | null; demande_ids?: number[]; demandes?: Demande[] } | null;
  demandes?: Demande[];
  plan?: { occupation_debut_prevue?: string | null; occupation_fin_prevue?: string | null; chargement_confirme?: boolean; arrets?: Arret[] } | null;
  demarree_a?: string | null; terminee_a?: string | null; chauffeur_libere_a?: string | null; vehicule_libere_a?: string | null;
  created_at?: string | null;
}
interface Chauffeur { id: number; user_id: number | null; nom_complet?: string | null; telephone?: string | null; utilisateur?: { nom?: string; prenom?: string } | null; }
interface Vehicule { id: number; immatriculation: string; marque?: string | null; modele?: string | null; }
interface Ressources { chauffeurs: Chauffeur[]; vehicules: Vehicule[]; }

@Component({ selector: 'app-course-detail-page', standalone: true, imports: [CommonModule], templateUrl: './course-detail.page.html', styleUrl: './course-detail.page.scss' })
export class CourseDetailPage implements OnInit {
  private readonly api = inject(ApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly loading = signal(true);
  protected readonly error = signal('');
  protected readonly validationInfo = signal('');
  protected readonly confirming = signal(false);
  protected readonly exportError = signal('');
  protected readonly course = signal<Course | null>(null);
  protected readonly demandes = signal<Demande[]>([]);
  protected readonly demandesLoading = signal(false);
  protected readonly ressources = signal<Ressources>({ chauffeurs: [], vehicules: [] });

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isInteger(id) || id < 1) { this.error.set('La course demandée est introuvable.'); this.loading.set(false); return; }
    this.api.get<ApiItem<Course>>(`/courses/${id}`).subscribe({
      next: ({ data: course }) => {
        this.course.set(course);
        this.chargerDemandes(course);
        forkJoin({
          chauffeurs: this.api.get<ApiPage<Chauffeur>>('/parametrage/chauffeurs', { params: { page: '1', per_page: '100' } }).pipe(catchError(() => of({ data: [] }))),
          vehicules: this.api.get<ApiPage<Vehicule>>('/parametrage/vehicules', { params: { page: '1', per_page: '100' } }).pipe(catchError(() => of({ data: [] }))),
        }).subscribe({
          next: ({ chauffeurs, vehicules }) => { this.ressources.set({ chauffeurs: chauffeurs.data, vehicules: vehicules.data }); this.loading.set(false); },
          error: (error: unknown) => { this.error.set(this.errorText(error)); this.loading.set(false); },
        });
      },
      error: (error: unknown) => { this.error.set(this.errorText(error)); this.loading.set(false); },
    });
  }
  protected chauffeur(): string {
    const course = this.course();
    const id = course?.chauffeur_id;
    const person = course?.current_preparation?.chauffeur ?? course?.chauffeur ?? this.ressources().chauffeurs.find((item) => Number(item.id) === Number(id));
    const name = `${person?.utilisateur?.prenom ?? ''} ${person?.utilisateur?.nom ?? ''}`.trim();
    return name || person?.nom_complet || (id != null ? `Chauffeur #${id}` : 'Non affecté');
  }
  protected chauffeurTelephone(): string {
    const course = this.course();
    const id = course?.chauffeur_id;
    const profile = course?.current_preparation?.chauffeur ?? course?.chauffeur ?? this.ressources().chauffeurs.find((item) => Number(item.id) === Number(id));
    return profile?.telephone?.trim() || 'Non renseigné';
  }
  protected vehicule(): string {
    const course = this.course();
    const id = course?.vehicule_id;
    const item = course?.current_preparation?.vehicule ?? course?.vehicule ?? this.ressources().vehicules.find((vehicle) => Number(vehicle.id) === Number(id));
    return item ? [item.immatriculation, item.marque, item.modele].filter(Boolean).join(' · ') : id != null ? `Véhicule #${id}` : 'Non affecté';
  }
  protected statut(): string { return (this.course()?.statut_execution || 'brouillon_preparation').replaceAll('_', ' '); }

  protected demandeur(demande: Demande): string {
    return [demande.demandeur?.prenom, demande.demandeur?.nom].filter(Boolean).join(' ').trim() || 'Non renseigné';
  }

  protected passagers(demande: Demande): string {
    const noms = (demande.employes ?? []).map((employe) => [employe.prenom, employe.nom].filter(Boolean).join(' ').trim()).filter(Boolean);
    return noms.join(', ') || this.demandeur(demande);
  }

  protected async exporterExcel(): Promise<void> {
    const course = this.course();
    if (!course) return;
    this.exportError.set('');
    const rows = [['Information', 'Valeur'], ...this.lignesExport(course)];
    const xmlRows = rows.map(([label, value]) => `<Row><Cell><Data ss:Type="String">${this.echapperXml(label)}</Data></Cell><Cell><Data ss:Type="String">${this.echapperXml(value)}</Data></Cell></Row>`).join('');
    const xml = `<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="Course"><Table>${xmlRows}</Table></Worksheet></Workbook>`;
    this.telecharger(new Blob(['\uFEFF', xml], { type: 'application/vnd.ms-excel;charset=utf-8' }), 'xls', course.id);
  }

  protected async exporterWord(): Promise<void> {
    const course = this.course();
    if (!course) return;
    this.exportError.set('');
    try {
      const { Document, HeadingLevel, Packer, Paragraph, TextRun } = await import('docx');
      const paragraphs = this.lignesExport(course).flatMap(([label, value]) => [
        new Paragraph({ children: [new TextRun({ text: label, bold: true })] }),
        new Paragraph({ text: value || '—' }),
      ]);
      const document = new Document({ sections: [{ children: [
        new Paragraph({ text: `Course CR-${course.id}`, heading: HeadingLevel.TITLE }),
        ...paragraphs,
      ] }] });
      this.telecharger(await Packer.toBlob(document), 'docx', course.id);
    } catch {
      this.exportError.set('Impossible de générer le document Word.');
    }
  }

  protected async exporterPdf(): Promise<void> {
    const course = this.course();
    if (!course) return;
    this.exportError.set('');
    try {
      const { jsPDF } = await import('jspdf');
      const pdf = new jsPDF();
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(18);
      pdf.text(`Course CR-${course.id}`, 18, 20);
      pdf.setFontSize(10);
      let y = 32;
      for (const [label, value] of this.lignesExport(course)) {
        const lines = pdf.splitTextToSize(value || '—', 174);
        const height = 6 + lines.length * 5;
        if (y + height > 282) {
          pdf.addPage();
          y = 20;
        }
        pdf.setFont('helvetica', 'bold');
        pdf.text(`${label} :`, 18, y);
        y += 5;
        pdf.setFont('helvetica', 'normal');
        pdf.text(lines, 18, y);
        y += lines.length * 5 + 6;
      }
      this.telecharger(pdf.output('blob'), 'pdf', course.id);
    } catch {
      this.exportError.set('Impossible de générer le fichier PDF.');
    }
  }

  protected retour(): void {
    const destination = this.route.snapshot.queryParamMap.get('source') === 'alerte'
      ? '/dashboard/gestion/alertes'
      : '/dashboard/gestion/demandes';
    void this.router.navigate([destination]);
  }
  protected retourLabel(): string {
    return this.route.snapshot.queryParamMap.get('source') === 'alerte' ? 'Retour aux alertes' : 'Retour aux demandes';
  }
  protected brouillons(): void { void this.router.navigate(['/dashboard/gestion/courses/brouillons']); }
  protected modifier(): void {
    const id = this.course()?.id;
    if (id) void this.router.navigate(['/dashboard/gestion/courses/nouvelle'], { queryParams: { courseId: id } });
  }
  protected confirmer(): void {
    const course = this.course();
    if (!course || course.statut_execution !== null || this.confirming()) return;
    this.confirming.set(true);
    this.error.set('');
    this.validationInfo.set('');
    this.api.post<ApiItem<Course>>(`/courses/${course.id}`, {
      version_attendue: course.lock_version,
      motif: 'Confirmation de la course',
    }, { headers: { 'Idempotency-Key': this.newIdempotencyKey() } }).subscribe({
      next: ({ data }) => {
        this.course.set(data);
        this.demandes.update((items) => items.map((demande) => ({ ...demande, statut: 'VALIDEE' })));
        this.confirming.set(false);
        this.validationInfo.set('Course confirmée. Les demandes associées sont validées et le chauffeur peut consulter sa mission.');
        void this.router.navigate(['/dashboard/gestion/demandes/historique']);
      },
      error: (error: unknown) => {
        this.error.set(this.errorText(error));
        this.confirming.set(false);
      },
    });
  }
  protected statutExecutionLabel(): string {
    switch (this.course()?.statut_execution) {
      case 'A_VENIR': return 'À venir';
      case 'EN_COURS': return 'En cours';
      case 'TERMINEE': return 'Terminée';
      default: return 'Brouillon';
    }
  }

  private lignesExport(course: Course): Array<[string, string]> {
    const rows: Array<[string, string]> = [
      ['Statut', this.statutExecutionLabel()],
      ['Version de préparation', String(course.version_preparation ?? 1)],
      ['Chauffeur', this.chauffeur()],
      ['Téléphone du chauffeur', this.chauffeurTelephone()],
      ['Véhicule', this.vehicule()],
      ['Début prévu', this.dateExport(course.plan?.occupation_debut_prevue)],
      ['Fin prévue', this.dateExport(course.plan?.occupation_fin_prevue)],
      ['Chargement vérifié', course.plan?.chargement_confirme ? 'Oui' : 'Non'],
      ['Départ réel', this.dateExport(course.demarree_a)],
      ['Fin réelle', this.dateExport(course.terminee_a)],
      ['Chauffeur disponible depuis', this.dateExport(course.chauffeur_libere_a)],
      ['Véhicule disponible depuis', this.dateExport(course.vehicule_libere_a)],
    ];
    const stops = course.plan?.arrets ?? [];
    if (stops.length) {
      stops.forEach((stop, index) => rows.push([
        `Arrêt ${stop.ordre ?? index + 1}`,
        [stop.lieu || 'Lieu non précisé', this.dateExport(stop.heure_prevue)].filter(Boolean).join(' · '),
      ]));
    } else {
      rows.push(['Itinéraire', 'Aucun arrêt renseigné']);
    }
    const demandeIds = course.demande_ids ?? [];
    rows.push(['Demandes associées', demandeIds.length ? demandeIds.map((id) => `#${id}`).join(', ') : 'Aucune']);
    rows.push(['Créée le', this.dateExport(course.created_at)]);
    return rows;
  }

  private chargerDemandes(course: Course): void {
    const included = course.demandes ?? course.current_preparation?.demandes ?? [];
    const ids = course.demande_ids?.length
      ? course.demande_ids
      : course.current_preparation?.demande_ids?.length
        ? course.current_preparation.demande_ids
        : included.map((demande) => demande.id);
    const byId = new Map(included.map((demande) => [Number(demande.id), demande]));
    const missingIds = ids.map(Number).filter((id) => Number.isInteger(id) && id > 0 && !byId.has(id));
    if (!missingIds.length) {
      this.demandes.set(ids.flatMap((id) => byId.has(Number(id)) ? [byId.get(Number(id))!] : []));
      return;
    }

    this.demandesLoading.set(true);
    forkJoin(missingIds.map((id) => this.api.get<ApiItem<Demande>>(`/traitement/demandes/${id}`).pipe(
      map((response) => response.data),
      catchError(() => of(null)),
    ))).subscribe((details) => {
      for (const demande of details) if (demande) byId.set(Number(demande.id), demande);
      this.demandes.set(ids.flatMap((id) => byId.has(Number(id)) ? [byId.get(Number(id))!] : []));
      this.demandesLoading.set(false);
    });
  }

  private dateExport(value?: string | null): string {
    if (!value) return '—';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('fr-FR');
  }

  private echapperXml(value: string): string {
    return value.replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&apos;',
    })[character] ?? character);
  }

  private telecharger(blob: Blob, extension: string, courseId: number): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = this.nomFichier(courseId, extension);
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  private nomFichier(courseId: number, extension: string): string {
    return `course-CR-${courseId}.${extension}`;
  }
  private newIdempotencyKey(): string {
    return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
          const r = Math.floor(Math.random() * 16);
          return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
        });
  }
  private errorText(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) return 'Impossible de charger les détails de la course.';
    if (error.status === 401) return 'Votre session a expiré. Reconnectez-vous.';
    if (error.status === 403) return 'Vous n’êtes pas autorisé à consulter cette course.';
    if (error.status === 404) return 'Cette course est introuvable.';
    if (error.status === 0) return 'Le serveur API est injoignable.';
    return (error.error as { message?: string } | null)?.message || 'Impossible de charger les détails de la course.';
  }
}
