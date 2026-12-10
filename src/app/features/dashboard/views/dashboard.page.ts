import { Component, computed, HostListener, inject, OnInit, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { HttpErrorResponse, HttpParams } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { Observable, catchError, firstValueFrom, forkJoin, map, of, switchMap } from 'rxjs';
import { CoreService } from '@/core/services/core.service';
import { AuthService } from '@/core/services/auth.service';
import { ApiService } from '@/core/services/api.service';

interface DashboardListResponse<T = unknown> {
  data?: T[];
  meta?: { current_page?: number; last_page?: number; total?: number };
  total?: number;
  last_page?: number;
}

interface DashboardMetric {
  label: string;
  value: string;
  detail: string;
  icon: string;
  tone: 'blue' | 'cyan' | 'green' | 'amber' | 'slate';
  route: string;
}

interface DashboardRequest {
  id: number;
  reference?: string | null;
  statut?: string | null;
  priorite?: string | null;
  urgence?: boolean | string | null;
  created_at?: string | null;
  updated_at?: string | null;
  validee_a?: string | null;
  annulee_a?: string | null;
  refusee_a?: string | null;
  date_depart?: string | null;
  heure_depart?: string | null;
  heure_retour?: string | null;
  motif?: string | null;
  commentaire?: string | null;
  direction?: { nom?: string | null } | string | null;
  service?: { nom?: string | null } | string | null;
  type_sortie?: { libelle?: string | null } | string | null;
  adresse_depart?: { adresse?: string | null } | string | null;
  adresse_retour?: { adresse?: string | null } | string | null;
  demandeur?: { nom?: string | null; prenom?: string | null; nom_complet?: string | null } | null;
  employes?: Array<{ nom?: string | null; prenom?: string | null; nom_complet?: string | null; fonction?: string | null }>;
  destinations?: Array<{ ordre?: number; adresse?: string | null; entite_geographique?: { adresse?: string | null } | null }>;
  objets?: Array<{ designation?: string | null; quantite?: number | null; description?: string | null }>;
  course_id?: number | null;
  chauffeur_telephone?: string | null;
  course?: DashboardCourseDetail | null;
}

interface DashboardPerson { id?: number; nom?: string | null; prenom?: string | null; nom_complet?: string | null; telephone?: string | null; utilisateur?: { nom?: string | null; prenom?: string | null } | null; }
interface DashboardVehicle { id?: number; immatriculation?: string | null; marque?: string | null; modele?: string | null; }
interface DashboardCourseDetail {
  id: number;
  reference?: string | null;
  statut_execution?: string | null;
  chauffeur_id?: number | null;
  vehicule_id?: number | null;
  chauffeur?: DashboardPerson | null;
  vehicule?: DashboardVehicle | null;
  current_preparation?: { chauffeur?: DashboardPerson | null; vehicule?: DashboardVehicle | null; plan?: { occupation_debut_prevue?: string | null; occupation_fin_prevue?: string | null } | null } | null;
  plan?: { occupation_debut_prevue?: string | null; occupation_fin_prevue?: string | null } | null;
}

interface DashboardCourse {
  id: number;
  statut_execution: string | null;
  chauffeur_id?: number | null;
  chauffeur?: {
    id?: number;
    nom_complet?: string | null;
    utilisateur?: { nom?: string | null; prenom?: string | null } | null;
  } | null;
  current_preparation?: {
    chauffeur_id?: number | null;
    chauffeur?: {
      id?: number;
      nom_complet?: string | null;
      utilisateur?: { nom?: string | null; prenom?: string | null } | null;
    } | null;
  } | null;
}

interface DashboardChauffeurProfile {
  id: number;
  telephone?: string | null;
  nom_complet?: string | null;
  utilisateur?: { nom?: string | null; prenom?: string | null } | null;
}

interface DashboardDriverFrequency {
  id: number;
  label: string;
  value: number;
  percent: number;
}

interface DriverCourse {
  id: number;
  statut_execution: 'A_VENIR' | 'EN_COURS' | 'TERMINEE' | 'ANNULEE' | null;
  plan?: {
    occupation_debut_prevue?: string | null;
    arrets?: Array<{ lieu?: string | null }>;
  } | null;
}

interface DriverCourseListResponse {
  data?: DriverCourse[];
  meta?: { current_page?: number; last_page?: number; total?: number };
}

interface ChartItem {
  label: string;
  value: number;
  color: string;
  percent: number;
}

type DagExportKey = 'kpi' | 'status' | 'priorities' | 'directions' | 'weekdays' | 'drivers';
interface DashboardExportRow {
  indicateur: string;
  valeur: number | string;
  detail: string;
}

type DagChartKind = Exclude<DagExportKey, 'kpi'>;
interface DashboardChartDetailRow {
  indicateur: string;
  valeur: number;
  part: number;
  detail: string;
}

interface DirectionMonthGroup { label: string; sortKey: string; demandes: DashboardRequest[]; }

type DriverChartKind = 'status' | 'stops' | 'locations' | 'weekdays';

const EXECUTED_MISSION_STATUSES = new Set(['A_VENIR', 'EN_COURS', 'TERMINEE', 'ANNULEE']);

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [NgTemplateOutlet, ReactiveFormsModule, RouterModule],
  templateUrl: '../dashboard.page.html',
  styleUrl: '../dashboard.page.scss',
})
export class DashboardPage implements OnInit {
  protected readonly coreService = inject(CoreService);
  private readonly authService = inject(AuthService);
  private readonly api = inject(ApiService);

  protected readonly metricsLoading = signal(true);
  protected readonly dashboardKpis = signal<DashboardMetric[]>([]);
  protected readonly overviewStatusChart = signal<ChartItem[]>([]);
  protected readonly overviewCategoryChart = signal<ChartItem[]>([]);
  protected readonly overviewCategoryDetails = signal<ChartItem[]>([]);
  protected readonly overviewLocations = signal<Array<{ label: string; value: number; percent: number }>>([]);
  protected readonly overviewLocationDetails = signal<Array<{ label: string; value: number; percent: number }>>([]);
  protected readonly overviewWeekdayChart = signal<Array<{ label: string; value: number; percent: number }>>([]);
  protected readonly overviewDriverFrequency = signal<DashboardDriverFrequency[]>([]);
  protected readonly overviewError = signal('');
  protected readonly exportEnCours = signal<string | null>(null);
  protected readonly exportError = signal('');
  protected readonly selectedDagChart = signal<DagChartKind | null>(null);
  protected readonly demandesDashboard = signal<DashboardRequest[]>([]);
  protected readonly selectedStatutDemande = signal<string | null>(null);
  protected readonly selectedDirection = signal<string | null>(null);
  protected readonly selectedJourDepart = signal<string | null>(null);
  protected readonly selectedDirectionDemande = signal<DashboardRequest | null>(null);
  protected readonly selectedDirectionDemandeDetail = signal<DashboardRequest | null>(null);
  protected readonly loadingDirectionDemande = signal(false);
  protected readonly directionDemandeError = signal('');
  private directionDemandeRequestVersion = 0;
  protected readonly demandesDirection = computed(() => {
    const direction = this.selectedDirection();
    if (!direction) return [];
    return this.demandesDashboard()
      .filter((demande) => this.directionLabel(demande) === direction)
      .sort((left, right) => this.sortDateDemande(right).localeCompare(this.sortDateDemande(left)));
  });
  protected readonly demandesParStatut = computed(() => {
    const label = this.selectedStatutDemande();
    if (!label) return [];
    const statutsParLibelle: Record<string, string[]> = {
      Brouillons: ['BROUILLON'], 'En attente': ['EN_ATTENTE'], 'À compléter': ['REVALIDATION_REQUISE'],
      Validées: ['VALIDEE'], Approuvées: ['APPROUVEE'], Refusées: ['REFUSEE'], Annulées: ['ANNULEE'], Terminées: ['TERMINEE'],
      'Non renseigné': [''],
    };
    const statuts = statutsParLibelle[label] ?? [label.toUpperCase()];
    return this.demandesDashboard().filter((demande) => statuts.includes(demande.statut?.trim().toUpperCase() ?? ''))
      .sort((left, right) => this.sortDateDemande(right).localeCompare(this.sortDateDemande(left)));
  });
  protected readonly demandesDirectionParMois = computed<DirectionMonthGroup[]>(() => {
    const groups = new Map<string, DirectionMonthGroup>();
    for (const demande of this.demandesDirection()) {
      const date = this.parseDateDemande(demande.created_at || demande.date_depart);
      const sortKey = date ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}` : '0000-00';
      const label = date
        ? new Date(date.getFullYear(), date.getMonth(), 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })
        : 'Date non renseignée';
      const group = groups.get(sortKey) ?? { label, sortKey, demandes: [] };
      group.demandes.push(demande);
      groups.set(sortKey, group);
    }
    return [...groups.values()].sort((left, right) => right.sortKey.localeCompare(left.sortKey));
  });
  protected readonly demandesJourDepart = computed(() => {
    const jour = this.selectedJourDepart();
    if (!jour) return [];
    return this.demandesDashboard()
      .filter((demande) => this.jourSemaineDepart(demande) === jour)
      .sort((left, right) => this.dateHeureTriDepart(left).localeCompare(this.dateHeureTriDepart(right)));
  });
  protected readonly detailStatistiqueDag = computed(() => {
    const type = this.selectedDagChart();
    if (!type) return null;
    let titre = '';
    let explication = '';
    let lignes: DashboardChartDetailRow[] = [];
    switch (type) {
      case 'status': {
        titre = this.titreStatutDemandes();
        explication = 'Répartition des demandes reçues selon leur statut actuel.';
        const total = this.chartTotal(this.overviewStatusChart());
        lignes = this.overviewStatusChart().map((item) => ({ indicateur: item.label, valeur: item.value, part: total ? Math.round(item.value / total * 100) : 0, detail: 'Statut actuel de la demande' }));
        break;
      }
      case 'priorities': {
        titre = this.titreCategorieDemandes();
        explication = 'Toutes les demandes en attente classées par priorité, y compris les catégories qui ne figurent pas dans le graphique résumé.';
        const total = this.chartTotal(this.overviewCategoryDetails());
        lignes = this.overviewCategoryDetails().map((item) => ({ indicateur: item.label, valeur: item.value, part: total ? Math.round(item.value / total * 100) : 0, detail: 'Priorité attribuée' }));
        break;
      }
      case 'directions': {
        titre = this.titreLieuxDemandes();
        explication = 'Nombre de demandes reçues pour chaque direction. La fiche complète inclut aussi les directions au-delà des principales affichées sur le graphique.';
        const total = this.overviewLocationDetails().reduce((sum, item) => sum + item.value, 0);
        lignes = this.overviewLocationDetails().map((item) => ({ indicateur: item.label, valeur: item.value, part: total ? Math.round(item.value / total * 100) : 0, detail: 'Part du total des demandes' }));
        break;
      }
      case 'weekdays': {
        titre = this.titreJoursDemandes();
        explication = 'Nombre de départs prévus pour chaque jour de la semaine.';
        const total = this.overviewWeekdayChart().reduce((sum, item) => sum + item.value, 0);
        lignes = this.overviewWeekdayChart().map((item) => ({ indicateur: item.label, valeur: item.value, part: total ? Math.round(item.value / total * 100) : 0, detail: 'Part du total des départs' }));
        break;
      }
      case 'drivers': {
        titre = 'Chauffeurs les plus sollicités';
        explication = 'Nombre de courses confirmées affectées par chauffeur. Les brouillons et les courses annulées sont exclus.';
        const total = this.overviewDriverFrequency().reduce((sum, item) => sum + item.value, 0);
        lignes = this.overviewDriverFrequency().map((item) => ({ indicateur: item.label, valeur: item.value, part: total ? Math.round(item.value / total * 100) : 0, detail: 'Part des affectations confirmées' }));
        break;
      }
    }
    return { titre, explication, total: lignes.reduce((sum, row) => sum + row.valeur, 0), lignes };
  });
  protected readonly overviewStatusDonut = computed(() => this.donutBackground(this.overviewStatusChart()));
  protected readonly overviewCategoryDonut = computed(() => this.donutBackground(this.overviewCategoryChart()));
  protected readonly isChauffeur = computed(() =>
    this.coreService.hasRole('chauffeur') || this.coreService.hasRole('pool_chauffeur'),
  );
  protected readonly isGestionnaire = computed(() =>
    this.coreService.hasRole('dag') || this.coreService.hasRole('super_admin'),
  );
  protected readonly isDemandeur = computed(() =>
    this.coreService.hasRole('agent') || this.coreService.hasRole('demandeur'),
  );
  protected readonly isDashboardAnalytics = computed(() => this.isGestionnaire() || this.isDemandeur());
  protected readonly chauffeurError = signal('');
  protected readonly chauffeurCourses = signal<DriverCourse[]>([]);
  protected readonly selectedChart = signal<DriverChartKind | null>(null);
  protected readonly missionStatusChart = computed(() => {
    const courses = this.chauffeurCourses();
    const statuses = [
      { label: 'À venir', status: 'A_VENIR', color: '#3b82f6' },
      { label: 'En cours', status: 'EN_COURS', color: '#f59e0b' },
      { label: 'Terminées', status: 'TERMINEE', color: '#10b981' },
      { label: 'Annulées', status: 'ANNULEE', color: '#94a3b8' },
    ] as const;
    return this.chartItems(statuses.map((item) => ({
      ...item,
      value: courses.filter((course) => course.statut_execution === item.status).length,
    })));
  });
  protected readonly stopCountChart = computed(() => {
    const courses = this.chauffeurCourses();
    return this.chartItems([
      { label: '0 à 1 arrêt', color: '#1d4ed8', value: courses.filter((course) => (course.plan?.arrets?.length ?? 0) <= 1).length },
      { label: '2 à 3 arrêts', color: '#06b6d4', value: courses.filter((course) => (course.plan?.arrets?.length ?? 0) >= 2 && (course.plan?.arrets?.length ?? 0) <= 3).length },
      { label: '4 arrêts et plus', color: '#f59e0b', value: courses.filter((course) => (course.plan?.arrets?.length ?? 0) >= 4).length },
    ]);
  });
  protected readonly departureLocations = computed(() => {
    const counts = new Map<string, number>();
    for (const course of this.chauffeurCourses()) {
      const location = course.plan?.arrets?.[0]?.lieu?.trim();
      if (location) counts.set(location, (counts.get(location) ?? 0) + 1);
    }
    const maximum = Math.max(1, ...counts.values());
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 5)
      .map(([label, value]) => ({ label, value, percent: Math.round((value / maximum) * 100) }));
  });
  protected readonly weekdayChart = computed(() => {
    const days = [
      { label: 'Lun', value: 0 },
      { label: 'Mar', value: 0 },
      { label: 'Mer', value: 0 },
      { label: 'Jeu', value: 0 },
      { label: 'Ven', value: 0 },
      { label: 'Sam', value: 0 },
      { label: 'Dim', value: 0 },
    ];
    for (const course of this.chauffeurCourses()) {
      const date = course.plan?.occupation_debut_prevue;
      if (!date) continue;
      const day = new Date(date).getDay();
      if (Number.isFinite(day)) days[(day + 6) % 7].value++;
    }
    const maximum = Math.max(1, ...days.map((day) => day.value));
    return days.map((day) => ({ ...day, percent: Math.round((day.value / maximum) * 100) }));
  });
  protected readonly missionKpis = computed(() => {
    const courses = this.chauffeurCourses();
    return [
      { label: 'Total des missions', value: courses.length, icon: 'bi bi-map', tone: 'blue' },
      { label: 'Missions à venir', value: courses.filter((course) => course.statut_execution === 'A_VENIR').length, icon: 'bi bi-calendar-check', tone: 'cyan' },
      { label: 'Missions en cours', value: courses.filter((course) => course.statut_execution === 'EN_COURS').length, icon: 'bi bi-play-circle', tone: 'green' },
      { label: 'Missions terminées', value: courses.filter((course) => course.statut_execution === 'TERMINEE').length, icon: 'bi bi-check-circle', tone: 'slate' },
    ];
  });
  protected readonly statusDonutBackground = computed(() => this.donutBackground(this.missionStatusChart()));
  protected readonly stopsPieBackground = computed(() => this.donutBackground(this.stopCountChart()));

  protected readonly afficherRenouvellement = signal(false);
  protected readonly enCours = signal(false);
  protected readonly erreur = signal('');
  protected readonly succes = signal('');

  protected readonly formulaire = new FormGroup({
    currentPassword: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    newPassword: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    confirmationPassword: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  ngOnInit(): void {
    this.chargerMetriques();
  }

  protected chargerMetriques(): void {
    if (this.isGestionnaire()) {
      this.metricsLoading.set(true);
      this.overviewError.set('');
      forkJoin({
        demandesATraiter: this.chargerToutesDemandesATraiter(),
        demandesHistorique: this.chargerToutesLesDemandesTraitees(),
        totalDemandesATraiter: this.api.get<DashboardListResponse>('/traitement/demandes?page=1&per_page=1'),
        courses: this.api.get<DashboardListResponse>('/courses?page=1&per_page=1'),
        chauffeurs: this.api.get<DashboardListResponse>('/parametrage/chauffeurs?statut=ACTIF&page=1&per_page=1'),
        vehicules: this.api.get<DashboardListResponse>('/parametrage/vehicules?statut=ACTIF&page=1&per_page=1'),
        coursesClassement: this.chargerToutesLesCourses(),
        profilsChauffeurs: this.chargerTousLesProfilsChauffeurs(),
      }).subscribe({
        next: ({ demandesATraiter, demandesHistorique, totalDemandesATraiter, courses, chauffeurs, vehicules, coursesClassement, profilsChauffeurs }) => {
          this.configurerGraphiquesDemandes([...demandesATraiter, ...demandesHistorique], true, demandesATraiter);
          this.configurerFrequenceChauffeurs(coursesClassement, profilsChauffeurs);
          this.dashboardKpis.set([
            this.metric('Demandes à traiter', totalDemandesATraiter, 'En attente de traitement', 'bi bi-inboxes', 'blue', '/dashboard/gestion/demandes'),
            this.metric('Missions', courses, 'Courses enregistrées', 'bi bi-map', 'cyan', '/dashboard/gestion/courses/brouillons'),
            this.metric('Chauffeurs actifs', chauffeurs, 'Comptes disponibles', 'bi bi-people', 'green', '/dashboard/gestion/chauffeurs'),
            this.metric('Véhicules actifs', vehicules, 'Dans le parc automobile', 'bi bi-car-front', 'amber', '/dashboard/gestion/parc-automobile'),
          ]);
          this.metricsLoading.set(false);
        },
        error: (error: unknown) => {
          this.overviewError.set(this.overviewErrorText(error));
          this.metricsLoading.set(false);
        },
      });
      return;
    }

    if (this.isChauffeur()) {
      this.chargerCoursesChauffeur();
      return;
    }

    if (this.isDemandeur()) {
      const currentUserId = this.coreService.currentUser()?.id;
      this.metricsLoading.set(true);
      this.overviewError.set('');
      if (currentUserId == null) {
        this.overviewError.set('Impossible d’identifier le demandeur connecté.');
        this.metricsLoading.set(false);
        return;
      }
      this.chargerToutesLesDemandes(currentUserId).subscribe({
        next: (demandes) => {
          this.configurerStatutDemandes(demandes);
          this.dashboardKpis.set([
            this.localMetric('Mes demandes', demandes.length, 'Demandes enregistrées', 'bi bi-send', 'blue', '/dashboard/demandes/suivi'),
          ]);
          this.metricsLoading.set(false);
        },
        error: (error: unknown) => {
          this.overviewError.set(this.overviewErrorText(error));
          this.metricsLoading.set(false);
        },
      });
      return;
    }

    this.dashboardKpis.set([]);
    this.metricsLoading.set(false);
  }

  protected async exporterStatistiqueDag(type: DagExportKey, metric?: DashboardMetric): Promise<void> {
    const exportKey = type === 'kpi' && metric ? 'kpi:' + metric.label : type;
    if (!this.isGestionnaire() || this.metricsLoading() || this.exportEnCours()) return;

    const statistique = this.donneesStatistiqueDag(type, metric);
    if (!statistique) return;

    this.exportEnCours.set(exportKey);
    this.exportError.set('');

    try {
      const ExcelJS = await import('exceljs');
      const workbook = new ExcelJS.Workbook();
      const maintenant = new Date();
      workbook.creator = 'ANINF';
      workbook.created = maintenant;
      workbook.modified = maintenant;

      const worksheet = workbook.addWorksheet(this.nomFeuilleExcel(statistique.titre), {
        views: [{ state: 'frozen', ySplit: 7 }],
      });
      worksheet.columns = [
        { header: 'Indicateur', key: 'indicateur', width: 34 },
        { header: 'Valeur', key: 'valeur', width: 18 },
        { header: 'Détail', key: 'detail', width: 48 },
      ];

      worksheet.mergeCells('A1:C1');
      worksheet.getCell('A1').value = 'Tableau de bord DAG — ' + statistique.titre;
      worksheet.getCell('A1').font = { bold: true, size: 16, color: { argb: 'FFFFFFFF' } };
      worksheet.getCell('A1').alignment = { vertical: 'middle' };
      worksheet.getCell('A1').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF173F78' } };
      worksheet.getRow(1).height = 30;

      worksheet.mergeCells('A2:C2');
      worksheet.getCell('A2').value = 'Données affichées le ' + maintenant.toLocaleString('fr-FR');
      worksheet.getCell('A2').font = { italic: true, color: { argb: 'FF53657A' } };
      worksheet.mergeCells('A3:C3');
      worksheet.getCell('A3').value = statistique.explication;
      worksheet.getCell('A3').font = { color: { argb: 'FF53657A' } };
      worksheet.addRow([]);
      this.ajouterSectionExcel(worksheet, statistique.titre, statistique.lignes);
      worksheet.autoFilter = { from: 'A7', to: 'C' + worksheet.rowCount };

      worksheet.eachRow((row) => {
        row.eachCell((cell) => {
          cell.alignment = { ...cell.alignment, vertical: 'middle', wrapText: true };
        });
      });

      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([new Uint8Array(buffer)], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download =
        'statistique-dag-' + this.nomFichierExcel(statistique.titre) + '-' + this.datePourNomFichier(maintenant) + '.xlsx';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      this.exportError.set('Le fichier Excel n’a pas pu être généré. Réessayez dans quelques instants.');
    } finally {
      this.exportEnCours.set(null);
    }
  }

  protected async exporterDossierDirection(): Promise<void> {
    const direction = this.selectedDirection();
    const demandeSelectionnee = this.selectedDirectionDemande();
    const sourceDemandes = demandeSelectionnee ? [demandeSelectionnee] : direction ? this.demandesDirection() : this.demandesDashboard();
    const demandes = [...new Map(sourceDemandes.map((demande) => [demande.id, demande])).values()];
    if (!demandes.length || this.exportEnCours()) return;

    this.exportEnCours.set('direction-detail');
    this.exportError.set('');
    try {
      const details = await Promise.all(demandes.map((demande) =>
        firstValueFrom(this.chargerDetailDemandeDirection(demande).pipe(catchError(() => of(demande)))),
      ));
      const profilsChauffeurs = await firstValueFrom(this.chargerTousLesProfilsChauffeurs().pipe(catchError(() => of([]))));
      const telephonesChauffeurs = new Map(profilsChauffeurs.filter((profil) => Boolean(profil.telephone)).map((profil) => [profil.id, profil.telephone as string]));
      const ExcelJS = await import('exceljs');
      const workbook = new ExcelJS.Workbook();
      const maintenant = new Date();
      workbook.creator = 'ANINF';
      workbook.created = maintenant;
      workbook.modified = maintenant;

      const mensualite = workbook.addWorksheet('Synthèse mensuelle', { views: [{ state: 'frozen', ySplit: 1 }] });
      mensualite.columns = [
        { header: 'Direction', key: 'direction', width: 38 },
        { header: 'Mois de création', key: 'mois', width: 24 },
        { header: 'Total', key: 'total', width: 14 },
        { header: 'Validées', key: 'validees', width: 14 },
        { header: 'Annulées', key: 'annulees', width: 14 },
        { header: 'Refusées', key: 'refusees', width: 14 },
        { header: 'En attente / autres', key: 'autres', width: 22 },
      ];
      const groupesMois = new Map<string, { direction: string; label: string; sortKey: string; demandes: DashboardRequest[] }>();
      for (const demande of details) {
        const date = this.parseDateDemande(demande.created_at || demande.date_depart);
        const sortKey = date ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}` : '0000-00';
        const label = date ? new Date(date.getFullYear(), date.getMonth(), 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) : 'Date non renseignée';
        const directionDemande = this.directionLabel(demande);
        const key = `${directionDemande}|${sortKey}`;
        const group = groupesMois.get(key) ?? { direction: directionDemande, label, sortKey, demandes: [] };
        group.demandes.push(demande);
        groupesMois.set(key, group);
      }
      for (const mois of [...groupesMois.values()].sort((a, b) => a.direction.localeCompare(b.direction) || b.sortKey.localeCompare(a.sortKey))) {
        const normalized = mois.demandes.map((demande) => this.normaliserStatut(demande.statut));
        mensualite.addRow({
          direction: mois.direction,
          mois: mois.label,
          total: mois.demandes.length,
          validees: normalized.filter((statut) => statut.includes('VALID')).length,
          annulees: normalized.filter((statut) => statut.includes('ANNUL')).length,
          refusees: normalized.filter((statut) => statut.includes('REFUS')).length,
          autres: normalized.filter((statut) => !['VALID', 'ANNUL', 'REFUS'].some((mot) => statut.includes(mot))).length,
        });
      }

      const historique = workbook.addWorksheet('Historique par mois', { views: [{ state: 'frozen', ySplit: 1 }] });
      historique.columns = [
        { header: 'Direction', key: 'direction', width: 38 },
        { header: 'Mois de création', key: 'month', width: 24 },
        { header: 'Date de demande', key: 'created', width: 22 },
        { header: 'Référence', key: 'reference', width: 22 },
        { header: 'Départ prévu', key: 'departure', width: 24 },
        { header: 'Statut', key: 'status', width: 20 },
      ];
      const groupesTries = [...groupesMois.values()].sort((a, b) =>
        a.direction.localeCompare(b.direction) || b.sortKey.localeCompare(a.sortKey),
      );
      for (const mois of groupesTries) {
        const demandesDuMois = [...mois.demandes].sort((a, b) =>
          this.sortDateDemande(b).localeCompare(this.sortDateDemande(a)),
        );
        for (const demande of demandesDuMois) {
          historique.addRow({
            direction: mois.direction,
            month: mois.label,
            created: this.dateHeureDemande(demande.created_at),
            reference: demande.reference || `Demande #${demande.id}`,
            departure: this.dateHeureDepart(demande),
            status: this.statutDemandeLabel(demande.statut),
          });
        }
      }

      details.sort((left, right) => this.directionLabel(left).localeCompare(this.directionLabel(right)) || this.sortDateDemande(left).localeCompare(this.sortDateDemande(right)));
      const fiche = workbook.addWorksheet('Détail des demandes', { views: [{ state: 'frozen', ySplit: 1 }] });
      workbook.views = [{ x: 0, y: 0, width: 10000, height: 20000, firstSheet: 0, activeTab: demandeSelectionnee ? 3 : 1, visibility: 'visible' }];
      fiche.columns = [
        { header: 'Direction', key: 'direction', width: 38 },
        { header: 'Date de création', key: 'created', width: 22 },
        { header: 'Référence', key: 'reference', width: 22 },
        { header: 'Statut', key: 'status', width: 20 },
        { header: 'Date de traitement / mise à jour', key: 'processed', width: 30 },
        { header: 'Demandeur', key: 'requester', width: 28 },
        { header: 'Service', key: 'service', width: 30 },
        { header: 'Type de sortie', key: 'type', width: 22 },
        { header: 'Départ prévu', key: 'departureDate', width: 22 },
        { header: 'Adresse de départ', key: 'departure', width: 34 },
        { header: 'Destinations', key: 'destinations', width: 42 },
        { header: 'Adresse de retour', key: 'returnAddress', width: 34 },
        { header: 'Heure de retour', key: 'returnTime', width: 22 },
        { header: 'Motif', key: 'motive', width: 36 },
        { header: 'Passagers', key: 'passengers', width: 42 },
        { header: 'Objets transportés', key: 'objects', width: 36 },
        { header: 'Course', key: 'course', width: 20 },
        { header: 'État de la course', key: 'courseStatus', width: 20 },
        { header: 'Chauffeur', key: 'driver', width: 30 },
        { header: 'Téléphone chauffeur', key: 'phone', width: 22 },
        { header: 'Véhicule', key: 'vehicle', width: 32 },
        { header: 'Début prévu de la course', key: 'courseStart', width: 24 },
        { header: 'Fin prévue de la course', key: 'courseEnd', width: 24 },
      ];
      for (const demande of details) {
        const preparation = demande.course?.current_preparation;
        const chauffeur = preparation?.chauffeur ?? demande.course?.chauffeur;
        const vehicule = preparation?.vehicule ?? demande.course?.vehicule;
        const plan = demande.course?.plan;
        fiche.addRow({
          direction: this.directionLabel(demande),
          created: this.dateHeureDemande(demande.created_at),
          reference: demande.reference || `Demande #${demande.id}`,
          status: this.statutDemandeLabel(demande.statut),
          processed: this.dateHeureDemande(demande.validee_a || demande.annulee_a || demande.refusee_a || demande.updated_at),
          requester: this.demandeurNom(demande),
          service: this.serviceLabel(demande),
          type: this.typeSortieLabel(demande),
          departureDate: this.dateHeureDepart(demande),
          departure: this.adresseLabel(demande.adresse_depart),
          destinations: (demande.destinations ?? []).map((destination, index) => `${destination.ordre ?? index + 1}. ${destination.adresse || destination.entite_geographique?.adresse || 'Adresse non renseignée'}`).join('\n') || '—',
          returnAddress: this.adresseLabel(demande.adresse_retour),
          returnTime: this.dateHeureDemande(demande.heure_retour),
          motive: demande.motif || '—',
          passengers: (demande.employes ?? []).map((passager) => `${this.nomPassager(passager)}${passager.fonction ? ` · ${passager.fonction}` : ''}`).join('\n') || '—',
          objects: (demande.objets ?? []).map((objet) => `${objet.designation || 'Objet'} · ${objet.quantite ?? '—'}${objet.description ? ` · ${objet.description}` : ''}`).join('\n') || '—',
          course: demande.course?.reference || (demande.course_id ? `CR-${demande.course_id}` : '—'),
          courseStatus: this.statutDemandeLabel(demande.course?.statut_execution),
          driver: chauffeur ? this.personneNom(chauffeur) : '—',
          phone: demande.chauffeur_telephone || chauffeur?.telephone || (chauffeur?.id ? telephonesChauffeurs.get(chauffeur.id) : undefined) || '—',
          vehicle: vehicule ? this.vehiculeNom(vehicule) : '—',
          courseStart: this.dateHeureDemande(plan?.occupation_debut_prevue),
          courseEnd: this.dateHeureDemande(plan?.occupation_fin_prevue),
        });
      }

      const fichesCompletes = workbook.addWorksheet('Fiches complètes', { views: [{ state: 'frozen', ySplit: 2 }] });
      fichesCompletes.columns = [{ width: 32 }, { width: 88 }];
      const ajouterSectionFiche = (titre: string): void => {
        const row = fichesCompletes.addRow([titre]);
        fichesCompletes.mergeCells(row.number, 1, row.number, 2);
        row.getCell(1).font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 12 };
        row.getCell(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF173F78' } };
        row.height = 24;
      };
      const ajouterChampFiche = (label: string, value: string): void => {
        const row = fichesCompletes.addRow([label, value]);
        row.getCell(1).font = { bold: true, color: { argb: 'FF344B66' } };
        row.getCell(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF0F4F9' } };
        row.eachCell((cell) => { cell.alignment = { vertical: 'top', wrapText: true }; });
      };
      for (const demande of details) {
        const preparation = demande.course?.current_preparation;
        const chauffeur = preparation?.chauffeur ?? demande.course?.chauffeur;
        const vehicule = preparation?.vehicule ?? demande.course?.vehicule;
        const plan = demande.course?.plan ?? preparation?.plan;
        const destinations = (demande.destinations ?? []).map((destination, index) => `${destination.ordre ?? index + 1}. ${destination.adresse || destination.entite_geographique?.adresse || 'Adresse non renseignée'}`).join('\n') || '—';
        const passagers = (demande.employes ?? []).map((personne) => `${this.nomPassager(personne)}${personne.fonction ? ` · ${personne.fonction}` : ''}`).join('\n') || 'Aucun passager renseigné.';
        const objets = (demande.objets ?? []).map((objet) => `${objet.designation || 'Objet'} · quantité : ${objet.quantite ?? '—'}${objet.description ? ` · ${objet.description}` : ''}`).join('\n') || 'Aucun objet renseigné.';
        fichesCompletes.addRow([demande.reference || `Demande #${demande.id}`]);
        const title = fichesCompletes.lastRow!;
        fichesCompletes.mergeCells(title.number, 1, title.number, 2);
        title.getCell(1).font = { bold: true, color: { argb: 'FF173F78' }, size: 16 };
        title.getCell(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE8F0FC' } };
        title.height = 30;
        ajouterChampFiche('Statut', this.statutDemandeLabel(demande.statut));
        ajouterChampFiche('Créée le', this.dateHeureDemande(demande.created_at));
        ajouterSectionFiche('Demande et trajet');
        ajouterChampFiche('Demandeur', this.demandeurNom(demande));
        ajouterChampFiche('Direction · service', `${this.directionLabel(demande)} · ${this.serviceLabel(demande)}`);
        ajouterChampFiche('Type de sortie', this.typeSortieLabel(demande));
        ajouterChampFiche('Départ prévu', this.dateHeureDepart(demande));
        ajouterChampFiche('Adresse de départ', this.adresseLabel(demande.adresse_depart));
        ajouterChampFiche('Adresse de retour', this.adresseLabel(demande.adresse_retour));
        ajouterChampFiche('Motif de la course', demande.motif || '—');
        ajouterChampFiche('Destinations', destinations);
        if (demande.commentaire) ajouterChampFiche('Commentaire', demande.commentaire);
        ajouterSectionFiche('Passagers et objets');
        ajouterChampFiche('Passagers', passagers);
        ajouterChampFiche('Objets transportés', objets);
        ajouterSectionFiche('Traitement et affectation');
        ajouterChampFiche('Statut de la demande', this.statutDemandeLabel(demande.statut));
        ajouterChampFiche('Date de traitement', this.dateHeureDemande(demande.validee_a || demande.annulee_a || demande.refusee_a));
        ajouterChampFiche('Course', demande.course?.reference || (demande.course?.id ? `CR-${demande.course.id}` : demande.course_id ? `CR-${demande.course_id}` : 'Aucune course associée'));
        ajouterChampFiche('État de la course', this.statutDemandeLabel(demande.course?.statut_execution));
        ajouterChampFiche('Chauffeur assigné', chauffeur ? this.personneNom(chauffeur) : '—');
        ajouterChampFiche('Téléphone du chauffeur', demande.chauffeur_telephone || chauffeur?.telephone || (chauffeur?.id ? telephonesChauffeurs.get(chauffeur.id) : undefined) || '—');
        ajouterChampFiche('Véhicule assigné', vehicule ? this.vehiculeNom(vehicule) : '—');
        ajouterChampFiche('Occupation prévue', `${this.dateHeureDemande(plan?.occupation_debut_prevue)} – ${this.dateHeureDemande(plan?.occupation_fin_prevue)}`);
        fichesCompletes.addRow([]);
        fichesCompletes.addRow([]);
      }
      for (const worksheet of [mensualite, historique, fiche]) {
        worksheet.autoFilter = { from: 'A1', to: `${worksheet.getColumn(worksheet.columnCount).letter}${worksheet.rowCount}` };
        worksheet.getRow(1).height = 28;
        worksheet.getRow(1).eachCell((cell) => {
          cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF173F78' } };
          cell.alignment = { vertical: 'middle', wrapText: true };
        });
        worksheet.eachRow((row, index) => {
          if (index === 1) return;
          row.eachCell((cell) => { cell.alignment = { vertical: 'top', wrapText: true }; });
        });
      }

      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([new Uint8Array(buffer)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = demandeSelectionnee
        ? `fiche-${this.nomFichierExcel(demandeSelectionnee.reference || String(demandeSelectionnee.id))}-${this.datePourNomFichier(maintenant)}.xlsx`
        : `demandes-${this.nomFichierExcel(direction || 'toutes-directions')}-${this.datePourNomFichier(maintenant)}.xlsx`;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      this.exportError.set('Le fichier Excel détaillé n’a pas pu être généré. Réessayez dans quelques instants.');
    } finally {
      this.exportEnCours.set(null);
    }
  }

  private donneesStatistiqueDag(
    type: DagExportKey,
    metric?: DashboardMetric,
  ): { titre: string; explication: string; lignes: DashboardExportRow[] } | null {
    if (type === 'kpi') {
      if (!metric) return null;
      const valeur = Number(metric.value);
      return {
        titre: metric.label,
        explication: metric.detail + '. Valeur actuelle affichée dans le tableau de bord DAG.',
        lignes: [{
          indicateur: metric.label,
          valeur: Number.isFinite(valeur) ? valeur : metric.value,
          detail: metric.detail,
        }],
      };
    }

    const versLignes = (items: Array<{ label: string; value: number; detail: string }>) =>
      items.map((item) => ({ indicateur: item.label, valeur: item.value, detail: item.detail }));

    switch (type) {
      case 'status':
        return {
          titre: 'Demandes par statut',
          explication: 'Répartition des demandes reçues selon leur statut actuel. Chaque pourcentage est calculé sur le total de cette série.',
          lignes: versLignes(this.overviewStatusChart().map((item) => ({
            label: item.label,
            value: item.value,
            detail: item.percent + ' %',
          }))),
        };
      case 'priorities':
        return {
          titre: 'Demandes par priorité',
          explication: 'Répartition complète des demandes en attente selon leur priorité, y compris les catégories masquées dans le graphique résumé.',
          lignes: versLignes(this.overviewCategoryDetails().map((item) => ({
            label: item.label,
            value: item.value,
            detail: item.percent + ' % des demandes en attente · priorité',
          }))),
        };
      case 'directions':
        return {
          titre: 'Demandes par direction',
          explication: 'Liste de toutes les directions avec le nombre de demandes et leur part du total. Le graphique résumé n’affiche que les principales.',
          lignes: versLignes(this.overviewLocationDetails().map((item) => ({
            label: item.label,
            value: item.value,
            detail: item.percent + ' % du total des demandes',
          }))),
        };
      case 'weekdays':
        return {
          titre: 'Départs par jour',
          explication: 'Nombre de départs prévus pour chaque jour de la semaine. Le pourcentage correspond à la part de chaque jour dans le total.',
          lignes: versLignes(this.overviewWeekdayChart().map((item) => ({
            label: item.label,
            value: item.value,
            detail: Math.round(item.value / Math.max(1, this.overviewWeekdayChart().reduce((total, day) => total + day.value, 0)) * 100) + ' % du total des départs',
          }))),
        };
      case 'drivers':
        return {
          titre: 'Chauffeurs les plus sollicités',
          explication: 'Nombre de courses confirmées affectées à chaque chauffeur. Les brouillons et courses annulées sont exclus.',
          lignes: versLignes(this.overviewDriverFrequency().map((item) => ({
            label: item.label,
            value: item.value,
            detail: Math.round(item.value / Math.max(1, this.overviewDriverFrequency().reduce((total, driver) => total + driver.value, 0)) * 100) + ' % des affectations confirmées',
          }))),
        };
    }
  }

  private chargerDetailDemandeDirection(demande: DashboardRequest): Observable<DashboardRequest> {
    const source = this.normaliserStatut(demande.statut) === 'EN_ATTENTE'
      ? this.api.get<unknown>(`/traitement/demandes/${demande.id}`).pipe(
          map((response) => {
            const detail = this.extraireDemande(response, demande.id);
            if (!detail) throw new Error('Le serveur n’a pas renvoyé la fiche détaillée de cette demande.');
            return { ...demande, ...detail, id: demande.id };
          }),
        )
      // Le détail traitement du backend est limité aux demandes en attente.
      // Pour l’historique, les informations complètes sont déjà présentes dans la liste.
      : of(demande);

    return source.pipe(
      switchMap((detail) => {
        const courseId = detail.course_id ?? detail.course?.id;
        if (!courseId || (detail.course?.plan && (detail.course?.current_preparation || (detail.course?.chauffeur && detail.course?.vehicule)))) return of(detail);
        return this.api.get<unknown>(`/courses/${courseId}`).pipe(
          map((response) => {
            const course = this.extraireCourse(response, courseId);
            return course ? { ...detail, course_id: courseId, course: { ...detail.course, ...course } } : detail;
          }),
          catchError(() => of(detail)),
        );
      }),
    );
  }
  private extraireDemande(value: unknown, id: number, depth = 0): DashboardRequest | null {
    if (depth > 6 || value === null || typeof value !== 'object') return null;
    if (Array.isArray(value)) {
      for (const row of value) {
        const found = this.extraireDemande(row, id, depth + 1);
        if (found) return found;
      }
      return null;
    }
    const row = value as Record<string, unknown>;
    if (Number(row['id'] ?? row['demande_id']) === id && (row['reference'] !== undefined || row['statut'] !== undefined || row['motif'] !== undefined)) {
      return { ...row, id } as unknown as DashboardRequest;
    }
    for (const key of ['data', 'demande', 'result', 'item', 'payload', 'attributes']) {
      const found = this.extraireDemande(row[key], id, depth + 1);
      if (found) return found;
    }
    return null;
  }

  private extraireCourse(value: unknown, id: number, depth = 0): DashboardCourseDetail | null {
    if (depth > 6 || value === null || typeof value !== 'object') return null;
    if (Array.isArray(value)) {
      for (const row of value) {
        const found = this.extraireCourse(row, id, depth + 1);
        if (found) return found;
      }
      return null;
    }
    const row = value as Record<string, unknown>;
    if (Number(row['id']) === id && ('statut_execution' in row || 'chauffeur' in row || 'current_preparation' in row || 'plan' in row)) {
      return row as unknown as DashboardCourseDetail;
    }
    for (const key of ['data', 'course', 'result', 'item', 'payload', 'attributes']) {
      const found = this.extraireCourse(row[key], id, depth + 1);
      if (found) return found;
    }
    return null;
  }

  private nomFeuilleExcel(value: string): string {
    return [...value].map((character) => '\\/?*[]:'.includes(character) ? ' ' : character).join('').trim().slice(0, 31) || 'Statistique DAG';
  }

  private nomFichierExcel(value: string): string {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  private ajouterSectionExcel(
    worksheet: import('exceljs').Worksheet,
    titre: string,
    lignes: Array<{ indicateur: string; valeur: string | number; detail: string }>,
  ): void {
    worksheet.addRow([]);
    const section = worksheet.addRow([titre]);
    worksheet.mergeCells(section.number, 1, section.number, 3);
    section.getCell(1).font = { bold: true, color: { argb: 'FF173F78' }, size: 12 };
    section.getCell(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE8F0FC' } };

    const entete = worksheet.addRow(['Indicateur', 'Nombre', 'Détail']);
    entete.eachCell((cell) => {
      cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF3478C8' } };
    });

    for (const ligne of lignes) {
      worksheet.addRow([ligne.indicateur, ligne.valeur, ligne.detail]);
    }
  }

  private datePourNomFichier(date: Date): string {
    const annee = date.getFullYear();
    const mois = String(date.getMonth() + 1).padStart(2, '0');
    const jour = String(date.getDate()).padStart(2, '0');
    return annee + '-' + mois + '-' + jour;
  }

  protected chargerCoursesChauffeur(): void {
    this.metricsLoading.set(true);
    this.chauffeurError.set('');
    this.chargerPageCoursesChauffeur(1, []);
  }

  protected titreStatutDemandes(): string {
    return this.isGestionnaire() ? 'Demandes par statut' : 'Mes demandes par statut';
  }

  protected titreCategorieDemandes(): string {
    return this.isGestionnaire() ? 'Demandes par priorité' : 'Demandes par type de sortie';
  }

  protected titreLieuxDemandes(): string {
    return this.isGestionnaire() ? 'Demandes par direction' : 'Principaux départs';
  }

  protected titreJoursDemandes(): string {
    return this.isGestionnaire() ? 'Départs par jour' : 'Demandes par jour de départ';
  }

  protected sousTitreCategorieDemandes(): string {
    return this.isGestionnaire() ? 'Niveau de priorité' : 'Selon le type de sortie';
  }

  protected sousTitreLieuxDemandes(): string {
    return this.isGestionnaire() ? 'Par direction' : 'Par lieu';
  }

  protected sousTitreJoursDemandes(): string {
    return this.isGestionnaire() ? 'Jour de la semaine' : 'Jour de départ';
  }

  protected chartTotal(items: ChartItem[]): number {
    return items.reduce((total, item) => total + item.value, 0);
  }

  private configurerFrequenceChauffeurs(courses: DashboardCourse[], profils: DashboardChauffeurProfile[]): void {
    const noms = new Map<number, string>();
    for (const profil of profils) {
      const nomUtilisateur = [profil.utilisateur?.prenom, profil.utilisateur?.nom].filter(Boolean).join(' ').trim();
      const nom = nomUtilisateur || profil.nom_complet?.trim();
      if (nom) noms.set(profil.id, nom);
    }

    const frequences = new Map<number, number>();
    for (const course of courses) {
      if (!['A_VENIR', 'EN_COURS', 'TERMINEE'].includes(course.statut_execution ?? '')) continue;
      const chauffeurId = course.chauffeur_id
        ?? course.current_preparation?.chauffeur_id
        ?? course.current_preparation?.chauffeur?.id
        ?? course.chauffeur?.id;
      if (chauffeurId == null) continue;
      frequences.set(chauffeurId, (frequences.get(chauffeurId) ?? 0) + 1);

      if (!noms.has(chauffeurId)) {
        const chauffeur = course.current_preparation?.chauffeur ?? course.chauffeur;
        const nomUtilisateur = [chauffeur?.utilisateur?.prenom, chauffeur?.utilisateur?.nom].filter(Boolean).join(' ').trim();
        const nom = nomUtilisateur || chauffeur?.nom_complet?.trim();
        if (nom) noms.set(chauffeurId, nom);
      }
    }

    const maximum = Math.max(1, ...frequences.values());
    this.overviewDriverFrequency.set([...frequences.entries()]
      .map(([id, value]) => ({ id, label: noms.get(id) || `Chauffeur #${id}`, value, percent: Math.round((value / maximum) * 100) }))
      .sort((left, right) => right.value - left.value || left.label.localeCompare(right.label, 'fr')));
  }

  private chargerToutesLesCourses(page = 1, chargees: DashboardCourse[] = []): Observable<DashboardCourse[]> {
    return this.api.get<DashboardListResponse<DashboardCourse>>(`/courses?page=${page}&per_page=100`).pipe(
      switchMap((response) => {
        const courses = [...chargees, ...(response.data ?? [])];
        const lastPage = response.meta?.last_page ?? response.last_page ?? page;
        return page < lastPage ? this.chargerToutesLesCourses(page + 1, courses) : of(courses);
      }),
    );
  }

  private chargerTousLesProfilsChauffeurs(page = 1, charges: DashboardChauffeurProfile[] = []): Observable<DashboardChauffeurProfile[]> {
    return this.api.get<DashboardListResponse<DashboardChauffeurProfile>>(`/parametrage/chauffeurs?page=${page}&per_page=100`).pipe(
      switchMap((response) => {
        const profils = [...charges, ...(response.data ?? [])];
        const lastPage = response.meta?.last_page ?? response.last_page ?? page;
        return page < lastPage ? this.chargerTousLesProfilsChauffeurs(page + 1, profils) : of(profils);
      }),
    );
  }

  private configurerGraphiquesDemandes(demandes: DashboardRequest[], gestionnaire: boolean, demandesATraiter: DashboardRequest[] = []): void {
    this.demandesDashboard.set(demandes);
    this.configurerStatutDemandes(demandes);
    const categoryCounts = new Map<string, number>();
    const locationCounts = new Map<string, number>();
    const weekdays = [
      { label: 'Lun', value: 0 },
      { label: 'Mar', value: 0 },
      { label: 'Mer', value: 0 },
      { label: 'Jeu', value: 0 },
      { label: 'Ven', value: 0 },
      { label: 'Sam', value: 0 },
      { label: 'Dim', value: 0 },
    ];
    for (const demande of (gestionnaire ? demandesATraiter : demandes)) {
      const category = gestionnaire ? this.prioriteLabel(demande) : this.typeSortieLabel(demande);
      categoryCounts.set(category, (categoryCounts.get(category) ?? 0) + 1);
    }

    for (const demande of demandes) {
      const location = gestionnaire ? this.directionLabel(demande) : this.departLabel(demande);
      locationCounts.set(location, (locationCounts.get(location) ?? 0) + 1);

      if (demande.date_depart) {
        const date = new Date(demande.date_depart);
        const day = date.getDay();
        if (Number.isFinite(date.getTime()) && Number.isFinite(day)) weekdays[(day + 6) % 7].value++;
      }
    }

    const palette = ['#1d4ed8', '#06b6d4', '#f59e0b', '#10b981', '#8b5cf6'];
    const categories = [...categoryCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const visibleCategories = categories.slice(0, 5).map(([label, value], index) => ({
      label, value, color: palette[index % palette.length],
    }));
    if (categories.length > 5) {
      visibleCategories.push({
        label: 'Autres',
        value: categories.slice(5).reduce((total, [, value]) => total + value, 0),
        color: '#94a3b8',
      });
    }
    this.overviewCategoryChart.set(this.chartItems(visibleCategories));
    this.overviewCategoryDetails.set(this.chartItems(categories.map(([label, value], index) => ({
      label,
      value,
      color: palette[index % palette.length],
    }))));

    const allLocations = [...locationCounts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const totalLocations = allLocations.reduce((total, [, value]) => total + value, 0);
    this.overviewLocationDetails.set(allLocations.map(([label, value]) => ({
      label,
      value,
      percent: totalLocations ? Math.round(value / totalLocations * 100) : 0,
    })));
    const topLocations = allLocations
      .slice(0, 5);
    const maximumLocationCount = Math.max(1, ...topLocations.map(([, value]) => value));
    this.overviewLocations.set(topLocations.map(([label, value]) => ({
      label,
      value,
      percent: Math.round((value / maximumLocationCount) * 100),
    })));

    const maximumWeekdayCount = Math.max(1, ...weekdays.map((day) => day.value));
    this.overviewWeekdayChart.set(weekdays.map((day) => ({
      ...day,
      percent: Math.round((day.value / maximumWeekdayCount) * 100),
    })));
  }

  private configurerStatutDemandes(demandes: DashboardRequest[]): void {
    const statuses = [
      { status: 'BROUILLON', label: 'Brouillons', color: '#94a3b8' },
      { status: 'EN_ATTENTE', label: 'En attente', color: '#f59e0b' },
      { status: 'REVALIDATION_REQUISE', label: 'À compléter', color: '#f97316' },
      { status: 'VALIDEE', label: 'Validées', color: '#10b981' },
      { status: 'APPROUVEE', label: 'Approuvées', color: '#14b8a6' },
      { status: 'REFUSEE', label: 'Refusées', color: '#ef4444' },
      { status: 'ANNULEE', label: 'Annulées', color: '#64748b' },
      { status: 'TERMINEE', label: 'Terminées', color: '#22c55e' },
    ];
    const statusCounts = new Map<string, number>();
    for (const demande of demandes) {
      const status = demande.statut?.trim().toUpperCase() || 'INCONNU';
      statusCounts.set(status, (statusCounts.get(status) ?? 0) + 1);
    }
    const knownStatuses = new Set(statuses.map((item) => item.status));
    const statusItems = statuses.map((item) => ({ ...item, value: statusCounts.get(item.status) ?? 0 }));
    for (const [status, value] of statusCounts) {
      if (!knownStatuses.has(status)) statusItems.push({ status, label: status === 'INCONNU' ? 'Non renseigné' : status, color: '#64748b', value });
    }
    this.overviewStatusChart.set(this.chartItems(statusItems));
  }

  private chargerToutesLesDemandes(demandeurId?: number): Observable<DashboardRequest[]> {
    return this.chargerPageDemandes('/demandes', 1, demandeurId, []);
  }

  private chargerToutesDemandesATraiter(): Observable<DashboardRequest[]> {
    return this.chargerPageDemandes('/traitement/demandes', 1, undefined, []);
  }

  private chargerToutesLesDemandesTraitees(): Observable<DashboardRequest[]> {
    return this.chargerPageDemandes('/traitement/historique', 1, undefined, []);
  }

  private chargerPageDemandes(endpoint: string, page: number, demandeurId: number | undefined, dejaChargees: DashboardRequest[]): Observable<DashboardRequest[]> {
    let params = new HttpParams().set('page', page).set('per_page', 100);
    if (demandeurId !== undefined) params = params.set('demandeur_id', demandeurId);
    return this.api.get<DashboardListResponse<DashboardRequest>>(endpoint, { params }).pipe(
      switchMap((response) => {
        const demandes = [...dejaChargees, ...(response.data ?? [])];
        const pageActuelle = response.meta?.current_page ?? page;
        const dernierePage = response.meta?.last_page ?? response.last_page ?? pageActuelle;
        return pageActuelle < dernierePage
          ? this.chargerPageDemandes(endpoint, pageActuelle + 1, demandeurId, demandes)
          : of(demandes);
      }),
    );
  }

  protected typeSortieLabel(demande: DashboardRequest): string {
    const type = demande.type_sortie;
    const label = typeof type === 'string' ? type : type?.libelle;
    return label?.trim() || 'Type non renseigné';
  }

  protected directionLabel(demande: DashboardRequest): string {
    const direction = demande.direction;
    const label = typeof direction === 'string' ? direction : direction?.nom;
    return label?.trim() || 'Direction non renseignée';
  }

  private departLabel(demande: DashboardRequest): string {
    const depart = demande.adresse_depart;
    const label = typeof depart === 'string' ? depart : depart?.adresse;
    return label?.trim() || 'Lieu non renseigné';
  }

  private prioriteLabel(demande: DashboardRequest): string {
    const urgence = typeof demande.urgence === 'string' ? demande.urgence.trim().toUpperCase() : demande.urgence;
    const priorite = demande.priorite?.trim().toUpperCase();
    if (urgence === true || urgence === 'URGENT' || urgence === 'URGENTE' || priorite === 'URGENT' || priorite === 'URGENTE') {
      return 'Urgentes';
    }
    if (urgence === 'PRIORITAIRE' || priorite === 'PRIORITAIRE') return 'Prioritaires';
    if (urgence === false || urgence === 'NORMALE' || priorite === 'NORMALE') return 'Normales';
    return 'Non renseignée';
  }

  protected statutDemandeLabel(statut?: string | null): string {
    if (!statut) return 'Non renseigné';
    const value = statut.toUpperCase();
    const labels: Record<string, string> = {
      EN_ATTENTE: 'En attente',
      REVALIDATION_REQUISE: 'À compléter',
      VALIDEE: 'Validée',
      VALIDEE_DAG: 'Validée',
      TRAITEE: 'Traitée',
      REFUSEE: 'Refusée',
      ANNULEE: 'Annulée',
      A_VENIR: 'À venir',
      EN_COURS: 'En cours',
      TERMINEE: 'Terminée',
    };
    return labels[value] ?? statut.replaceAll('_', ' ').toLowerCase().replace(/^./, (letter) => letter.toUpperCase());
  }

  protected dateHeureDemande(value?: string | null): string {
    const date = this.parseDateDemande(value);
    return date ? date.toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : '—';
  }

  protected dateHeureDepart(demande: DashboardRequest): string {
    const date = demande.date_depart;
    const time = demande.heure_depart;
    if (!date) return time ? this.dateHeureDemande(time) : '—';
    const joined = time && !date.includes('T') ? `${date}T${time}` : date;
    return this.dateHeureDemande(joined);
  }

  protected demandeurNom(demande: DashboardRequest): string {
    const requester = demande.demandeur;
    if (!requester) return '—';
    return requester.nom_complet || [requester.prenom, requester.nom].filter(Boolean).join(' ') || '—';
  }

  protected serviceLabel(demande: DashboardRequest): string {
    const service = demande.service;
    return (typeof service === 'string' ? service : service?.nom)?.trim() || 'Service non renseigné';
  }

  protected adresseLabel(value: DashboardRequest['adresse_depart']): string {
    return (typeof value === 'string' ? value : value?.adresse)?.trim() || '—';
  }

  protected nomPassager(passager: NonNullable<DashboardRequest['employes']>[number]): string {
    return passager.nom_complet || [passager.prenom, passager.nom].filter(Boolean).join(' ') || 'Passager non renseigné';
  }

  protected chauffeurAffecte(demande: DashboardRequest): string {
    const preparation = demande.course?.current_preparation;
    const chauffeur = preparation?.chauffeur ?? demande.course?.chauffeur;
    return chauffeur ? this.personneNom(chauffeur) : '—';
  }

  protected telephoneChauffeur(demande: DashboardRequest): string {
    const preparation = demande.course?.current_preparation;
    return preparation?.chauffeur?.telephone ?? demande.course?.chauffeur?.telephone ?? '—';
  }

  protected vehiculeAffecte(demande: DashboardRequest): string {
    const vehicule = demande.course?.current_preparation?.vehicule ?? demande.course?.vehicule;
    return vehicule ? this.vehiculeNom(vehicule) : '—';
  }

  private personneNom(personne: DashboardPerson): string {
    return personne.nom_complet || [personne.utilisateur?.prenom ?? personne.prenom, personne.utilisateur?.nom ?? personne.nom].filter(Boolean).join(' ') || '—';
  }

  private vehiculeNom(vehicule: DashboardVehicle): string {
    return [vehicule.immatriculation, vehicule.marque, vehicule.modele].filter(Boolean).join(' · ') || '—';
  }

  private normaliserStatut(statut?: string | null): string {
    return (statut ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
  }

  private sortDateDemande(demande: DashboardRequest): string {
    return demande.created_at || demande.date_depart || '';
  }

  protected dateHeureTriDepart(demande: DashboardRequest): string {
    return `${demande.date_depart || ''}T${demande.heure_depart || ''}`;
  }

  private jourSemaineDepart(demande: DashboardRequest): string | null {
    if (!demande.date_depart) return null;
    const date = new Date(demande.date_depart);
    if (Number.isNaN(date.getTime())) return null;
    return ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'][date.getDay()];
  }

  private parseDateDemande(value?: string | null): Date | null {
    if (!value) return null;
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  private localMetric(label: string, value: number, detail: string, icon: string, tone: DashboardMetric['tone'], route: string): DashboardMetric {
    return { label, value: String(value), detail, icon, tone, route };
  }

  private overviewErrorText(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) return 'Une erreur inattendue est survenue pendant le chargement du tableau de bord.';
    if (error.status === 401) return 'Votre session a expiré. Reconnectez-vous.';
    if (error.status === 403) return 'Votre rôle ne permet pas de consulter les statistiques demandées.';
    if (error.status === 0) return 'Le serveur API est injoignable. Vérifiez votre connexion puis réessayez.';
    return (error.error as { message?: string } | null)?.message || 'Impossible de charger les données du tableau de bord.';
  }

  protected ouvrirGraphique(chart: DriverChartKind): void {
    this.selectedChart.set(chart);
  }

  protected ouvrirDetailDag(chart: DagChartKind): void {
    this.selectedDagChart.set(chart);
    this.selectedStatutDemande.set(null);
    this.selectedJourDepart.set(null);
    this.selectedDirection.set(null);
    this.selectedDirectionDemande.set(null);
    this.selectedDirectionDemandeDetail.set(null);
    this.directionDemandeError.set('');
  }

  protected fermerDetailDag(): void {
    this.directionDemandeRequestVersion++;
    this.selectedDagChart.set(null);
    this.selectedStatutDemande.set(null);
    this.selectedDirection.set(null);
    this.selectedJourDepart.set(null);
    this.selectedDirectionDemande.set(null);
    this.selectedDirectionDemandeDetail.set(null);
    this.loadingDirectionDemande.set(false);
    this.directionDemandeError.set('');
  }

  protected exporterDetailDag(): void {
    const type = this.selectedDagChart();
    if (type) void this.exporterStatistiqueDag(type);
  }

  protected ouvrirDemandesDirection(direction: string): void {
    this.directionDemandeRequestVersion++;
    this.selectedDirection.set(direction);
    this.selectedDirectionDemande.set(null);
    this.selectedDirectionDemandeDetail.set(null);
    this.directionDemandeError.set('');
  }

  protected ouvrirDemandesJour(jour: string): void {
    this.directionDemandeRequestVersion++;
    this.selectedJourDepart.set(jour);
    this.selectedDirection.set(null);
    this.selectedDirectionDemande.set(null);
    this.selectedDirectionDemandeDetail.set(null);
    this.loadingDirectionDemande.set(false);
    this.directionDemandeError.set('');
  }

  protected revenirAuxJours(): void {
    this.directionDemandeRequestVersion++;
    this.selectedJourDepart.set(null);
    this.selectedDirectionDemande.set(null);
    this.selectedDirectionDemandeDetail.set(null);
    this.loadingDirectionDemande.set(false);
    this.directionDemandeError.set('');
  }

  protected ouvrirDemandesStatut(statut: string): void {
    this.directionDemandeRequestVersion++;
    this.selectedStatutDemande.set(statut);
    this.selectedDirection.set(null);
    this.selectedJourDepart.set(null);
    this.selectedDirectionDemande.set(null);
    this.selectedDirectionDemandeDetail.set(null);
    this.loadingDirectionDemande.set(false);
    this.directionDemandeError.set('');
  }

  protected revenirAuxStatuts(): void {
    this.directionDemandeRequestVersion++;
    this.selectedStatutDemande.set(null);
    this.selectedDirectionDemande.set(null);
    this.selectedDirectionDemandeDetail.set(null);
    this.loadingDirectionDemande.set(false);
    this.directionDemandeError.set('');
  }

  protected revenirAuxDirections(): void {
    this.directionDemandeRequestVersion++;
    this.selectedDirection.set(null);
    this.selectedDirectionDemande.set(null);
    this.selectedDirectionDemandeDetail.set(null);
    this.loadingDirectionDemande.set(false);
    this.directionDemandeError.set('');
  }

  protected revenirAuxDemandesDirection(): void {
    this.directionDemandeRequestVersion++;
    this.selectedDirectionDemande.set(null);
    this.selectedDirectionDemandeDetail.set(null);
    this.loadingDirectionDemande.set(false);
    this.directionDemandeError.set('');
  }

  protected ouvrirFicheDemandeDirection(demande: DashboardRequest): void {
    const requestVersion = ++this.directionDemandeRequestVersion;
    this.selectedDirectionDemande.set(demande);
    this.selectedDirectionDemandeDetail.set(null);
    this.directionDemandeError.set('');
    this.loadingDirectionDemande.set(true);
    this.chargerDetailDemandeDirection(demande).subscribe({
      next: (detail) => {
        if (requestVersion !== this.directionDemandeRequestVersion) return;
        this.selectedDirectionDemandeDetail.set(detail);
        this.loadingDirectionDemande.set(false);
      },
      error: (error: unknown) => {
        if (requestVersion !== this.directionDemandeRequestVersion) return;
        this.directionDemandeError.set(this.overviewErrorText(error));
        this.loadingDirectionDemande.set(false);
      },
    });
  }

  protected fermerGraphique(): void {
    this.selectedChart.set(null);
  }

  @HostListener('document:keydown.escape')
  protected fermerGraphiqueAvecEchap(): void {
    if (this.selectedChart()) this.fermerGraphique();
  }

  protected titreGraphique(): string {
    switch (this.selectedChart()) {
      case 'status': return 'Missions par statut';
      case 'stops': return 'Répartition des trajets';
      case 'locations': return 'Principaux départs';
      case 'weekdays': return 'Départs par jour';
      default: return '';
    }
  }

  private chargerPageCoursesChauffeur(page: number, loadedCourses: DriverCourse[]): void {
    this.api.get<DriverCourseListResponse>(`/courses?page=${page}&per_page=100`).subscribe({
      next: (response) => {
        const courses = [...loadedCourses, ...(response.data ?? [])];
        const currentPage = response.meta?.current_page ?? page;
        const lastPage = response.meta?.last_page ?? currentPage;
        if (currentPage < lastPage) {
          this.chargerPageCoursesChauffeur(currentPage + 1, courses);
          return;
        }
        this.chauffeurCourses.set(courses.filter((course) =>
          EXECUTED_MISSION_STATUSES.has(course.statut_execution ?? ''),
        ));
        this.metricsLoading.set(false);
      },
      error: (error: unknown) => {
        this.chauffeurError.set(this.courseErrorText(error));
        this.metricsLoading.set(false);
      },
    });
  }

  private chartItems(items: Array<{ label: string; value: number; color: string }>): ChartItem[] {
    const total = items.reduce((sum, item) => sum + item.value, 0);
    return items.map((item) => ({
      ...item,
      percent: total > 0 ? Math.round((item.value / total) * 100) : 0,
    }));
  }

  private donutBackground(items: ChartItem[]): string {
    const total = items.reduce((sum, item) => sum + item.value, 0);
    if (!total) return 'conic-gradient(#e2e8f0 0% 100%)';
    let start = 0;
    const stops = items.map((item) => {
      const end = start + (item.value / total) * 100;
      const stop = `${item.color} ${start}% ${end}%`;
      start = end;
      return stop;
    });
    return `conic-gradient(${stops.join(', ')})`;
  }

  private courseErrorText(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) return 'Impossible de charger vos missions.';
    if (error.status === 401) return 'Votre session a expiré. Reconnectez-vous.';
    if (error.status === 403) return 'Votre rôle ne permet pas de consulter les missions affectées.';
    if (error.status === 0) return 'Le serveur API est injoignable.';
    return (error.error as { message?: string } | null)?.message || 'Impossible de charger vos missions.';
  }

  private metric(label: string, response: DashboardListResponse | null, detail: string, icon: string, tone: DashboardMetric['tone'], route: string): DashboardMetric {
    const total = response?.meta?.total ?? response?.total;
    const hasTotal = typeof total === 'number' && Number.isFinite(total);
    return {
      label,
      value: hasTotal ? String(total) : '—',
      detail: hasTotal ? detail : response ? 'Total non fourni par l’API' : 'API indisponible',
      icon,
      tone,
      route,
    };
  }

  renouvelerMotDePasse(): void {
    this.erreur.set('');
    this.succes.set('');
    this.formulaire.reset();
    this.afficherRenouvellement.set(true);
  }

  fermerRenouvellement(): void {
    if (this.enCours()) return;

    this.afficherRenouvellement.set(false);
    this.erreur.set('');
    this.formulaire.reset();
  }

  enregistrerNouveauMotDePasse(): void {
    this.erreur.set('');
    this.succes.set('');

    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      this.erreur.set('Veuillez remplir les trois champs.');
      return;
    }

    const {
      currentPassword,
      newPassword,
      confirmationPassword,
    } = this.formulaire.getRawValue();

    if (newPassword !== confirmationPassword) {
      this.erreur.set('La confirmation ne correspond pas au nouveau mot de passe.');
      return;
    }

    if (currentPassword === newPassword) {
      this.erreur.set('Le nouveau mot de passe doit être différent de l’ancien.');
      return;
    }

    this.enCours.set(true);

    this.authService.changePassword(currentPassword, newPassword).subscribe({
      next: () => {
        this.enCours.set(false);
        this.afficherRenouvellement.set(false);
        this.formulaire.reset();
        this.succes.set('Votre mot de passe a été renouvelé avec succès.');
      },
      error: (err: unknown) => {
        this.enCours.set(false);

        if (err instanceof HttpErrorResponse) {
          const message = err.error?.message;

          this.erreur.set(
            typeof message === 'string'
              ? message
              : 'Impossible de renouveler le mot de passe. Vérifiez votre mot de passe actuel et réessayez.',
          );
        } else {
          this.erreur.set('Une erreur inattendue est survenue.');
        }
      },
    });
  }
}
