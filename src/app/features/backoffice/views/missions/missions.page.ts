import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '@/core/services/api.service';
import { CoreService } from '@/core/services/core.service';

interface Course {
  id: number;
  events?: Array<{ id: number; action: string; demande_ids: number[]; created_at: string | null }>;
  statut_execution: string | null;
  lock_version: number;
  chauffeur_id?: number | null;
  vehicule_id?: number | null;
  plan?: {
    occupation_debut_prevue?: string | null;
    occupation_fin_prevue?: string | null;
    arrets?: Array<{ ordre?: number; lieu?: string; heure_prevue?: string | null }>;
  } | null;
  demarree_a?: string | null;
  terminee_a?: string | null;
}
interface CourseListResponse { data: Course[]; meta?: { current_page: number; last_page: number; total: number }; }

@Component({
  selector: 'app-missions-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './missions.page.html',
  styleUrl: './missions.page.scss',
})
export class MissionsPage implements OnInit {
  private readonly api = inject(ApiService);
  private readonly core = inject(CoreService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly history = this.route.snapshot.data['missionStatus'] === 'history';
  protected readonly title = this.history ? 'Historique des missions' : 'Missions planifiées';
  protected readonly loading = signal(true);
  protected readonly error = signal('');
  protected readonly courses = signal<Course[]>([]);
  protected readonly missionMetrics = computed(() => {
    const courses = this.courses();
    return this.history
      ? [
          { label: 'Missions terminées', value: courses.filter((course) => course.statut_execution === 'TERMINEE').length, icon: 'bi bi-check-circle', tone: 'green' },
          { label: 'Missions annulées', value: courses.filter((course) => course.statut_execution === 'ANNULEE').length, icon: 'bi bi-x-circle', tone: 'amber' },
          { label: 'Missions chargées', value: courses.length, icon: 'bi bi-clock-history', tone: 'blue' },
        ]
      : [
          { label: 'Missions à venir', value: courses.filter((course) => course.statut_execution === 'A_VENIR').length, icon: 'bi bi-calendar-check', tone: 'blue' },
          { label: 'Missions en cours', value: courses.filter((course) => course.statut_execution === 'EN_COURS').length, icon: 'bi bi-play-circle', tone: 'green' },
          { label: 'Missions chargées', value: courses.length, icon: 'bi bi-map', tone: 'cyan' },
        ];
  });
  protected readonly total = signal(0);
  protected readonly page = signal(1);
  protected readonly lastPage = signal(1);

  ngOnInit(): void { this.charger(); }

  protected charger(page = 1): void {
    this.loading.set(true);
    this.error.set('');
    const assignedToMe = this.core.hasRole('chauffeur')
      && !this.core.hasRole('pool_chauffeur')
      && !this.core.hasRole('super_admin');
    const assignedFilter = assignedToMe ? '&assigned_to_me=true' : '';
    this.api.get<CourseListResponse>(`/courses?page=${page}&per_page=100${assignedFilter}`).subscribe({
      next: (response) => {
        const courses = response.data ?? [];
        this.courses.set(courses.filter((course) => this.history
          ? course.statut_execution === 'TERMINEE' || course.statut_execution === 'ANNULEE'
          : course.statut_execution === 'A_VENIR' || course.statut_execution === 'EN_COURS'));
        this.total.set(response.meta?.total ?? courses.length);
        this.page.set(response.meta?.current_page ?? page);
        this.lastPage.set(response.meta?.last_page ?? 1);
        this.loading.set(false);
      },
      error: (error: unknown) => { this.error.set(this.errorText(error)); this.loading.set(false); },
    });
  }

  protected ouvrir(course: Course): void { void this.router.navigate(['/dashboard/missions', course.id]); }
  protected aUneDemandeAnnulee(course: Course): boolean { return course.events?.some((event) => event.action === 'demande_annulee') ?? false; }
  protected precedente(): void { if (this.page() > 1) this.charger(this.page() - 1); }
  protected suivante(): void { if (this.page() < this.lastPage()) this.charger(this.page() + 1); }
  protected statutLabel(status: string | null): string {
    switch (status) {
      case 'A_VENIR': return 'À venir';
      case 'EN_COURS': return 'En cours';
      case 'TERMINEE': return 'Terminée';
      case 'ANNULEE': return 'Annulée';
      default: return 'Indéterminé';
    }
  }

  private errorText(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) return 'Impossible de charger les courses.';
    if (error.status === 401) return 'Votre session a expiré. Reconnectez-vous.';
    if (error.status === 403) return 'Votre rôle ne permet pas de consulter les courses affectées.';
    if (error.status === 0) return 'Le serveur API est injoignable.';
    return (error.error as { message?: string } | null)?.message || 'Impossible de charger les courses.';
  }
}
