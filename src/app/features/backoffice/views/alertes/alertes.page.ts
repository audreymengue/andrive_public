import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, forkJoin, map, of } from 'rxjs';
import { ApiService } from '@/core/services/api.service';
import { TransportService, CancellationAlert } from '@/core/services/transport.service';
import { Signalement, SignalementService } from '@/core/services/signalement.service';

interface AlerteChauffeur { id: number; nom_complet?: string | null; utilisateur?: { nom?: string | null; prenom?: string | null } | null; }
interface AlerteVehicule { id: number; immatriculation?: string | null; marque?: string | null; modele?: string | null; }
interface AlerteCourse {
  id: number;
  statut_execution?: string | null;
  chauffeur_id?: number | null;
  plan?: { occupation_debut_prevue?: string | null; occupation_fin_prevue?: string | null } | null;
}
interface DemandeAnnulee extends CancellationAlert {
  date_depart?: string | null;
  heure_depart?: string | null;
  heure_retour?: string | null;
  commentaire?: string | null;
  direction?: { nom?: string | null } | null;
  service?: { nom?: string | null } | null;
  type_sortie?: { libelle?: string | null } | null;
  adresse_depart?: { adresse?: string | null } | null;
  adresse_retour?: { adresse?: string | null } | null;
  destinations?: Array<{ ordre?: number; entite_geographique?: { adresse?: string | null } | null }>;
  employes?: Array<{ nom?: string | null; prenom?: string | null; fonction?: string | null }>;
  objets?: Array<{ designation?: string | null; quantite?: number | null; description?: string | null }>;
}

@Component({ selector: 'app-alertes-page', standalone: true, imports: [CommonModule], templateUrl: './alertes.page.html', styleUrl: './alertes.page.scss' })
export class AlertesPage implements OnInit {
  private readonly api = inject(ApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly transport = inject(TransportService);
  private readonly signalementApi = inject(SignalementService);
  protected readonly signalements = signal<Signalement[]>([]);
  protected readonly notificationSignalementId = signal<number | null>(null);
  protected readonly notificationSignalementActive = signal(false);
  protected readonly chauffeurs = signal<Map<number, AlerteChauffeur>>(new Map());
  protected readonly vehicules = signal<Map<number, AlerteVehicule>>(new Map());
  protected readonly courses = signal<Map<number, AlerteCourse>>(new Map());
  protected readonly annulations = signal<DemandeAnnulee[]>([]);
  protected readonly annulationSelectionnee = signal<DemandeAnnulee | null>(null);
  protected readonly chargementSignalements = signal(true);
  protected readonly chargementAnnulations = signal(true);
  protected readonly erreurSignalements = signal('');
  protected readonly erreurAnnulations = signal('');
  private signalementRequestVersion = 0;

  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => this.applyNotificationTarget(params.get('signalement_id')));
  }

  protected actualiser(): void {
    this.chargementSignalements.set(true); this.chargementAnnulations.set(true);
    this.erreurSignalements.set(''); this.erreurAnnulations.set('');
    const requestVersion = ++this.signalementRequestVersion;
    this.chargerContexteSignalements();
    if (this.notificationSignalementActive()) {
      this.annulations.set([]);
      this.annulationSelectionnee.set(null);
      this.chargementAnnulations.set(false);
      const targetId = this.notificationSignalementId();
      if (targetId === null) {
        this.signalements.set([]);
        this.chargementSignalements.set(false);
        this.erreurSignalements.set('La référence du signalement indiquée par la notification est invalide.');
      } else {
        this.signalementApi.get(targetId).subscribe({
          next: (response) => {
            if (requestVersion !== this.signalementRequestVersion) return;
            const signalement = response.data;
            if (!signalement || Number(signalement.id) !== targetId) {
              this.signalements.set([]);
              this.erreurSignalements.set('Le signalement associé à cette notification est introuvable.');
            } else {
              this.signalements.set([signalement]);
            }
            this.chargementSignalements.set(false);
          },
          error: (error: unknown) => {
            if (requestVersion !== this.signalementRequestVersion) return;
            this.erreurSignalements.set(this.messageErreur(error));
            this.chargementSignalements.set(false);
          },
        });
      }
    } else {
      this.signalementApi.list({ page: 1, per_page: 50 }).subscribe({
        next: (response) => {
          if (requestVersion !== this.signalementRequestVersion) return;
          this.signalements.set(response.data ?? []);
          this.chargementSignalements.set(false);
        },
        error: (error: unknown) => {
          if (requestVersion !== this.signalementRequestVersion) return;
          this.erreurSignalements.set(this.messageErreur(error));
          this.chargementSignalements.set(false);
        },
      });
    }
    if (this.notificationSignalementActive()) return;

    this.transport.annulations().subscribe({
      next: (r) => {
        if (requestVersion !== this.signalementRequestVersion) return;
        const items = (r.data ?? []).filter((item) => item.statut?.toUpperCase() === 'ANNULEE') as DemandeAnnulee[];
        if (items.length === 0) {
          this.annulations.set([]);
          this.chargementAnnulations.set(false);
          return;
        }
        const enriched = items.map((item) => {
          if (item.annule_par || item.auteur || item.demandeur?.prenom || item.demandeur?.nom) return of(item);
          return this.api.get<{ data: DemandeAnnulee }>(`/demandes/${item.id}`).pipe(
            map((detail) => ({ ...item, ...detail.data })),
            catchError(() => of(item)),
          );
        });

        forkJoin(enriched).subscribe({
          next: (rows) => { if (requestVersion !== this.signalementRequestVersion) return; this.annulations.set(rows); this.chargementAnnulations.set(false); },
          error: (e: unknown) => { if (requestVersion !== this.signalementRequestVersion) return; this.erreurAnnulations.set(this.messageErreur(e)); this.chargementAnnulations.set(false); },
        });
      },
      error: (e: unknown) => { if (requestVersion !== this.signalementRequestVersion) return; this.erreurAnnulations.set(this.messageErreur(e)); this.chargementAnnulations.set(false); },
    });
  }
  protected afficherTousLesSignalements(): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { signalement_id: null },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
  protected sourceRessource(type: string): string { return type === 'VEHICULE' ? 'Véhicule' : 'Chauffeur'; }
  protected voirAnnulation(item: DemandeAnnulee): void { this.annulationSelectionnee.set(item); }
  protected fermerAnnulation(): void { this.annulationSelectionnee.set(null); }
  protected ouvrirCourse(item: Signalement): void {
    if (!item.course_id) return;
    void this.router.navigate(['/dashboard/gestion/courses', item.course_id], { queryParams: { source: 'alerte' } });
  }
  protected ressourceNom(item: Signalement): string {
    if (item.type_ressource === 'CHAUFFEUR') {
      const chauffeur = item.chauffeur ?? this.chauffeurs().get(item.ressource_id);
      return this.nomChauffeur(chauffeur) || `Chauffeur #${item.ressource_id}`;
    }
    const vehicule = item.vehicule ?? this.vehicules().get(item.ressource_id);
    return vehicule ? [vehicule.immatriculation, vehicule.marque, vehicule.modele].filter(Boolean).join(' · ') || `Véhicule #${item.ressource_id}` : `Véhicule #${item.ressource_id}`;
  }
  protected chauffeurNom(item: Signalement): string {
    if (item.chauffeur) return this.nomChauffeur(item.chauffeur) || `Chauffeur #${item.ressource_id}`;
    const course = item.course ?? (item.course_id ? this.courses().get(item.course_id) : undefined);
    const id = course?.chauffeur_id ?? (item.type_ressource === 'CHAUFFEUR' ? item.ressource_id : null);
    return id ? this.nomChauffeur(this.chauffeurs().get(id)) || `Chauffeur #${id}` : '—';
  }
  protected courseEtat(item: Signalement): string {
    if (!item.course_id) return '—';
    const course = item.course ?? this.courses().get(item.course_id);
    const labels: Record<string, string> = { A_VENIR: 'À venir', EN_COURS: 'En cours', TERMINEE: 'Terminée', ANNULEE: 'Annulée' };
    const status = course?.statut_execution;
    const start = course?.plan?.occupation_debut_prevue;
    const end = course?.plan?.occupation_fin_prevue;
    return [status ? labels[status] ?? status : '', start ? this.dateHeure(start) : '', end ? `Fin ${this.dateHeure(end)}` : ''].filter(Boolean).join(' · ') || 'Détails indisponibles';
  }
  protected nomAuteur(item: DemandeAnnulee): string {
    const annulateur = item.annule_par || item.auteur;
    if (annulateur) return annulateur;
    const demandeur = [item.demandeur?.prenom, item.demandeur?.nom].filter(Boolean).join(' ');
    return demandeur || '—';
  }
  protected nomEmploye(employe: NonNullable<DemandeAnnulee['employes']>[number]): string {
    return [employe.prenom, employe.nom].filter(Boolean).join(' ') || 'Nom non renseigné';
  }
  private chargerContexteSignalements(): void {
    const params = { page: '1', per_page: '100' };
    forkJoin({
      chauffeurs: this.api.get<{ data?: AlerteChauffeur[] }>('/parametrage/chauffeurs', { params }).pipe(catchError(() => of({ data: [] as AlerteChauffeur[] }))),
      vehicules: this.api.get<{ data?: AlerteVehicule[] }>('/parametrage/vehicules', { params }).pipe(catchError(() => of({ data: [] as AlerteVehicule[] }))),
      courses: this.api.get<{ data?: AlerteCourse[] }>('/courses', { params }).pipe(catchError(() => of({ data: [] as AlerteCourse[] }))),
    }).subscribe(({ chauffeurs, vehicules, courses }) => {
      this.chauffeurs.set(new Map((chauffeurs.data ?? []).map((item) => [item.id, item])));
      this.vehicules.set(new Map((vehicules.data ?? []).map((item) => [item.id, item])));
      this.courses.set(new Map((courses.data ?? []).map((item) => [item.id, item])));
    });
  }
  private applyNotificationTarget(rawId: string | null): void {
    this.notificationSignalementActive.set(rawId !== null);
    if (rawId === null) {
      this.notificationSignalementId.set(null);
      this.actualiser();
      return;
    }

    const id = Number(rawId);
    this.notificationSignalementId.set(Number.isSafeInteger(id) && id > 0 ? id : null);
    this.actualiser();
  }
  private nomChauffeur(chauffeur?: AlerteChauffeur | Signalement['chauffeur']): string {
    const user = chauffeur?.utilisateur;
    return [user?.prenom, user?.nom].filter(Boolean).join(' ').trim() || chauffeur?.nom_complet || '';
  }
  private dateHeure(value: string): string {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('fr-FR');
  }
  private messageErreur(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) return 'Impossible de récupérer cette liste.';
    if (error.status === 403) return 'Votre compte ne dispose pas de la permission de consulter ces alertes.';
    if (error.status === 0) return 'Le serveur API est injoignable.';
    return error.error?.message || 'Impossible de récupérer cette liste.';
  }
}
