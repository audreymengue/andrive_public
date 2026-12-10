import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '@/core/services/api.service';

interface Chauffeur {
  id: number;
  user_id: number | null;
  nom_complet?: string | null;
  utilisateur?: { nom?: string | null; prenom?: string | null; statut?: string | null } | null;
}

interface Course {
  id: number;
  statut_execution: string | null;
  chauffeur_id: number | null;
  vehicule_id?: number | null;
  created_at?: string | null;
  demarree_a?: string | null;
  terminee_a?: string | null;
  chauffeur?: { nom_complet?: string | null } | null;
  vehicule?: { immatriculation?: string | null; marque?: string | null; modele?: string | null } | null;
  plan?: { occupation_debut_prevue?: string | null; occupation_fin_prevue?: string | null } | null;
}

interface ApiPage<T> { data: T[]; meta?: { last_page?: number; total?: number }; }

@Component({
  selector: 'app-chauffeur-historique-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chauffeur-historique.page.html',
  styleUrl: './chauffeur-historique.page.scss',
})
export class ChauffeurHistoriquePage implements OnInit {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);

  protected readonly chauffeurs = signal<Chauffeur[]>([]);
  protected readonly courses = signal<Course[]>([]);
  protected readonly chauffeurId = signal<number | null>(null);
  protected readonly moisSelectionne = signal('');
  protected readonly loading = signal(true);
  protected readonly error = signal('');

  protected readonly chauffeurSelectionne = computed(() => this.chauffeurs().find((item) => item.id === this.chauffeurId()) ?? null);
  protected readonly coursesDuChauffeur = computed(() => this.courses()
    .filter((course) => course.chauffeur_id === this.chauffeurId() && ['TERMINEE', 'ANNULEE'].includes((course.statut_execution ?? '').toUpperCase()))
    .sort((a, b) => (this.dateCourse(b)?.getTime() ?? 0) - (this.dateCourse(a)?.getTime() ?? 0)));
  protected readonly moisDisponibles = computed(() => {
    const groups = new Map<string, { key: string; label: string; count: number; courses: Course[] }>();
    for (const course of this.coursesDuChauffeur()) {
      const date = this.dateCourse(course);
      const key = date ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}` : '0000-00';
      const group = groups.get(key) ?? {
        key,
        label: date ? new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' }).format(date) : 'Date inconnue',
        count: 0,
        courses: [],
      };
      group.count++;
      group.courses.push(course);
      groups.set(key, group);
    }
    return [...groups.values()].sort((a, b) => b.key.localeCompare(a.key));
  });
  protected readonly moisAffiches = computed(() => this.moisSelectionne()
    ? this.moisDisponibles().filter((month) => month.key === this.moisSelectionne())
    : this.moisDisponibles());

  ngOnInit(): void { this.charger(); }

  protected charger(): void {
    this.loading.set(true);
    this.error.set('');
    this.api.get<ApiPage<Chauffeur>>('/parametrage/chauffeurs', { params: { page: '1', per_page: '100' } }).subscribe({
      next: (response) => {
        this.chauffeurs.set((response.data ?? []).filter((item) => item.user_id !== null && item.utilisateur));
        this.chargerCourses(1, []);
      },
      error: (error: unknown) => this.echec(error),
    });
  }

  protected choisirChauffeur(value: string): void {
    this.chauffeurId.set(value ? Number(value) : null);
    this.moisSelectionne.set('');
  }

  protected choisirMois(value: string): void { this.moisSelectionne.set(value); }

  protected nom(chauffeur: Chauffeur): string {
    return [chauffeur.utilisateur?.prenom, chauffeur.utilisateur?.nom].filter(Boolean).join(' ').trim()
      || chauffeur.nom_complet
      || `Chauffeur #${chauffeur.id}`;
  }

  protected dateLabel(course: Course): string { return this.dateCourse(course)?.toLocaleString('fr-FR') ?? 'Date non renseignée'; }

  protected vehiculeLabel(course: Course): string {
    return [course.vehicule?.immatriculation, course.vehicule?.marque, course.vehicule?.modele].filter(Boolean).join(' · ') || 'Véhicule non renseigné';
  }

  protected statutLabel(course: Course): string {
    return course.statut_execution?.toUpperCase() === 'ANNULEE' ? 'Annulée' : 'Terminée';
  }

  protected ouvrirCourse(course: Course): void {
    void this.router.navigate(['/dashboard/gestion/courses', course.id]);
  }

  protected retourTraitement(): void { void this.router.navigate(['/dashboard/gestion/demandes']); }

  private chargerCourses(page: number, accumulees: Course[]): void {
    this.api.get<ApiPage<Course>>('/courses', { params: { page: String(page), per_page: '100' } }).subscribe({
      next: (response) => {
        const all = [...accumulees, ...(response.data ?? [])];
        const lastPage = response.meta?.last_page ?? page;
        if (page < lastPage) {
          this.chargerCourses(page + 1, all);
          return;
        }
        this.courses.set(all);
        this.loading.set(false);
      },
      error: (error: unknown) => this.echec(error),
    });
  }

  private dateCourse(course: Course): Date | null {
    const value = course.statut_execution?.toUpperCase() === 'TERMINEE'
      ? course.terminee_a ?? course.demarree_a ?? course.plan?.occupation_debut_prevue
      : course.plan?.occupation_debut_prevue ?? course.demarree_a ?? course.created_at;
    if (!value) return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  private echec(error: unknown): void {
    this.loading.set(false);
    if (!(error instanceof HttpErrorResponse)) {
      this.error.set('Impossible de charger l’historique des chauffeurs.');
      return;
    }
    this.error.set(error.status === 403
      ? 'Votre rôle ne permet pas de consulter les chauffeurs ou les courses.'
      : error.status === 0
        ? 'Le serveur API est injoignable.'
        : (error.error as { message?: string } | null)?.message || 'Impossible de charger l’historique des chauffeurs.');
  }
}
