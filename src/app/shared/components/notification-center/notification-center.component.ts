import { CommonModule } from '@angular/common';
import { HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Component, DestroyRef, HostListener, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { timer } from 'rxjs';
import { ApiService } from '@/core/services/api.service';
import { CoreService } from '@/core/services/core.service';
import { notificationTargetRoute, type NotificationNavigationItem } from '@/features/notifications/notification-navigation';

interface NotificationRow extends NotificationNavigationItem {
  id: string | number;
  title?: string;
  titre?: string;
  message?: string;
  contenu?: string;
  content?: string;
  body?: string;
  text?: string;
  description?: string;
  details?: string;
  type?: string;
  evenement?: string;
  created_at?: string;
  date?: string;
  read_at?: string | null;
  lu?: boolean | number | string;
  lue?: boolean | number | string;
  read?: boolean;
  reference_demande?: string | null;
  demande?: { id?: string | number; reference?: string } | null;
  mission?: { id?: string | number; reference?: string } | null;
  course?: { id?: string | number; reference?: string } | null;
}

@Component({
  selector: 'app-notification-center',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification-center.component.html',
  styleUrl: './notification-center.component.scss',
})
export class NotificationCenterComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);
  private readonly core = inject(CoreService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly open = signal(false);
  protected readonly unreadOnly = signal(false);
  protected readonly loading = signal(false);
  protected readonly error = signal('');
  protected readonly rows = signal<NotificationRow[]>([]);
  protected readonly unreadCount = signal(0);
  protected readonly markingAll = signal(false);
  private unreadCountRequestVersion = 0;

  ngOnInit(): void {
    this.refresh();
    timer(10_000, 10_000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      if (this.open()) this.refresh();
      else this.refreshUnreadCount();
    });
  }

  protected toggle(): void {
    this.open.update(value => !value);
    if (this.open()) this.refresh();
  }

  protected setFilter(unread: boolean): void {
    if (this.unreadOnly() === unread) return;
    this.unreadOnly.set(unread);
    this.refresh();
  }

  protected refresh(): void {
    this.loading.set(true);
    this.error.set('');
    const params = new HttpParams().set('page', 1).set('per_page', 6).set('non_lues', this.unreadOnly());
    this.api.get<unknown>('/notifications', { params }).subscribe({
      next: response => {
        const root = this.record(response);
        const data = root['data'];
        const nested = this.record(data);
        const raw = Array.isArray(data) ? data : Array.isArray(nested['data']) ? nested['data'] : Array.isArray(nested['notifications']) ? nested['notifications'] : Array.isArray(root['notifications']) ? root['notifications'] : [];
        this.rows.set(raw.map(value => {
          const row = this.record(value);
          return { ...row, id: typeof row['id'] === 'string' || typeof row['id'] === 'number' ? row['id'] : '' } as NotificationRow;
        }));
        this.loading.set(false);
      },
      error: error => { this.error.set(this.errorMessage(error)); this.loading.set(false); },
    });
    this.refreshUnreadCount();
  }

  private refreshUnreadCount(): void {
    const requestVersion = ++this.unreadCountRequestVersion;
    this.api.get<unknown>('/notifications/unread-count').subscribe({
      next: response => {
        if (requestVersion !== this.unreadCountRequestVersion) return;
        const root = this.record(response);
        const data = this.record(root['data']);
        const count = root['count'] ?? root['unread_count'] ?? data['count'] ?? data['unread_count'] ?? (typeof root['data'] === 'number' ? root['data'] : 0);
        this.unreadCount.set(Math.max(0, Number(count) || 0));
      },
    });
  }

  protected isRead(item: NotificationRow): boolean {
    return item.read_at != null || item.lu === true || item.lu === 1 || item.lu === '1' || item.lue === true || item.lue === 1 || item.lue === '1' || item.read === true;
  }

  protected title(item: NotificationRow): string {
    const data = this.record(item.data);
    const related = this.record(data['demande'] ?? data['mission'] ?? data['course']);
    const value = item.titre || item.title || data['titre'] || data['title'] || data['objet'] || data['subject'];
    if (typeof value === 'string' && value.trim()) return value.trim();
    const evenement = item.evenement || item.type || String(data['evenement'] ?? data['event'] ?? '');
    const reference = item.reference_demande ?? related['reference'] ?? data['reference_demande'] ?? data['reference'];
    const titles: Record<string, string> = {
      COURSE_ASSIGNEE: 'Nouvelle mission affectée',
      DEMANDE_VALIDEE: 'Demande validée',
      DEMANDE_SOUMISE: 'Nouvelle demande à traiter',
      DEMANDE_RESOUMISE: 'Demande modifiée à revalider',
      DEMANDE_ANNULEE: 'Demande annulée par le demandeur',
      TRANSPORT_SIGNALEMENT: 'Nouveau signalement transport',
      COURSE_DEMARREE: 'Mission démarrée',
      COURSE_TERMINEE: 'Mission terminée',
    };
    const mapped = titles[evenement.toLocaleUpperCase()];
    if (mapped) return reference && evenement.toLocaleUpperCase().startsWith('DEMANDE') ? `${mapped} · ${reference}` : mapped;
    if (reference && /demande|request|sortie/i.test(evenement)) return `Demande ${String(reference)}`;
    if (reference && /mission|course|chauffeur/i.test(evenement)) return `Mission ${String(reference)}`;
    return evenement ? this.humanize(evenement) : 'Notification';
  }
  protected message(item: NotificationRow): string {
    const data = this.record(item.data);
    const related = this.record(data['demande'] ?? data['mission'] ?? data['course']);
    const nested = this.record(data['notification'] ?? data['payload']);
    const message = item.message || item.contenu || item.content || item.body || item.text || item.description || item.details
      || data['message'] || data['contenu'] || data['content'] || data['description'] || data['body'] || data['text'] || data['details']
      || nested['message'] || nested['contenu'] || nested['content'] || nested['description'] || nested['body'] || nested['text'] || nested['details'];
    if (typeof message === 'string' && message.trim()) return message.trim();
    const reference = item.reference_demande ?? related['reference'] ?? data['reference_demande'] ?? data['reference'];
    const status = data['statut'] ?? data['status'];
    if (reference && status) return `Référence ${String(reference)} · Statut : ${this.humanize(String(status))}`;
    if (reference) return `Référence ${String(reference)}`;
    return 'Une nouvelle information est disponible.';
  }
  protected date(item: NotificationRow): string | null { return item.created_at || item.date || null; }

  protected markAllRead(): void {
    if (!this.unreadCount() || this.markingAll()) return;
    this.markingAll.set(true);
    this.api.patch<unknown>('/notifications/read-all', {}).subscribe({
      next: () => { this.unreadCount.set(0); this.markingAll.set(false); this.refresh(); },
      error: error => { this.error.set(this.errorMessage(error)); this.markingAll.set(false); },
    });
  }

  protected openNotification(item: NotificationRow): void {
    if (!this.isRead(item)) {
      // Update the badge immediately and ignore unread-count responses started before this read.
      this.unreadCountRequestVersion++;
      this.unreadCount.update(count => Math.max(0, count - 1));
      this.rows.update(rows => rows.map(row => row.id === item.id
        ? { ...row, read: true, lu: true, lue: true, read_at: new Date().toISOString() }
        : row));
      this.api.patch<unknown>(`/notifications/${encodeURIComponent(String(item.id))}/read`, {}).subscribe({
        error: () => this.refreshUnreadCount(),
      });
    }
    this.open.set(false);
    void this.router.navigateByUrl(this.targetRoute(item));
  }

  protected seeAll(): void {
    this.open.set(false);
    void this.router.navigate(['/dashboard/notifications']);
  }

  protected icon(item: NotificationRow): string {
    const type = `${item.evenement ?? ''} ${item.type ?? ''} ${this.title(item)} ${this.message(item)}`.toLocaleLowerCase();
    if (/signalement|incident|alerte/.test(type)) return 'bi-exclamation-triangle';
    if (/mission|course|chauffeur/.test(type)) return 'bi-car-front';
    if (/demande|request|sortie/.test(type)) return 'bi-inbox';
    if (/gestion|validation|traitement/.test(type)) return 'bi-clipboard-check';
    return 'bi-info-circle';
  }

  @HostListener('document:click', ['$event'])
  protected closeOnOutside(event: MouseEvent): void {
    const target = event.target;
    if (target instanceof Element && !target.closest('.notification-center')) this.open.set(false);
  }

  @HostListener('document:keydown.escape')
  protected closeOnEscape(): void { this.open.set(false); }

  @HostListener('window:focus')
  protected refreshOnFocus(): void {
    if (this.open()) this.refresh();
    else this.refreshUnreadCount();
  }

  private targetRoute(item: NotificationRow): string {
    const roles = this.core.currentUser()?.roles?.map(role => role.nom.trim().toLocaleLowerCase()) ?? [];
    return notificationTargetRoute(item, roles);
  }

  private record(value: unknown): Record<string, any> {
    return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, any> : {};
  }

  private humanize(value: string): string {
    return value.replace(/[._-]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/\b\p{L}/gu, letter => letter.toLocaleUpperCase());
  }

  private errorMessage(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) return 'Une erreur est survenue. Réessayez.';
    if (error.status === 0) return 'Le serveur API est injoignable.';
    if (error.status === 403) return 'Vous ne pouvez pas consulter ces notifications.';
    return error.error?.message || 'Impossible de charger les notifications.';
  }
}
