import { CommonModule } from '@angular/common';
import { HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '@/core/services/api.service';
import { CoreService } from '@/core/services/core.service';
import { notificationTargetRoute, type NotificationNavigationItem } from './notification-navigation';

interface NotificationItem extends NotificationNavigationItem {
  // Laravel notifications commonly use UUIDs as primary keys.
  id: string | number;
  titre?: string | null;
  title?: string | null;
  message?: string | null;
  contenu?: string | null;
  content?: string | null;
  body?: string | null;
  text?: string | null;
  description?: string | null;
  details?: string | null;
  type?: string | null;
  evenement?: string | null;
  reference_demande?: string | null;
  created_at?: string | null;
  date?: string | null;
  lu?: boolean | number | string | null;
  lue?: boolean | number | string | null;
  read?: boolean | null;
  read_at?: string | null;
}

interface NotificationPage {
  items: NotificationItem[];
  currentPage: number;
  lastPage: number;
  total: number;
}

@Component({
  selector: 'app-notifications-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.page.html',
  styleUrl: './notifications.page.scss',
})
export class NotificationsPage implements OnInit {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);
  private readonly core = inject(CoreService);
  protected readonly notifications = signal<NotificationItem[]>([]);
  protected readonly unreadCount = signal(0);
  protected readonly loading = signal(true);
  protected readonly error = signal('');
  protected readonly unreadOnly = signal(false);
  protected readonly page = signal(1);
  protected readonly lastPage = signal(1);
  protected readonly total = signal(0);
  protected readonly markingIds = signal<Set<string | number>>(new Set());
  protected readonly markingAll = signal(false);
  private readonly perPage = 12;

  ngOnInit(): void { this.refresh(); }

  protected refresh(): void {
    this.loading.set(true);
    this.error.set('');
    const params = new HttpParams()
      .set('page', this.page())
      .set('per_page', this.perPage)
      .set('non_lues', this.unreadOnly());
    this.api.get<unknown>('/notifications', { params }).subscribe({
      next: (response) => {
        const result = this.parsePage(response);
        this.notifications.set(result.items);
        this.page.set(result.currentPage);
        this.lastPage.set(result.lastPage);
        this.total.set(result.total);
        this.loading.set(false);
      },
      error: (err: unknown) => {
        this.error.set(this.errorMessage(err));
        this.loading.set(false);
      },
    });
    this.loadUnreadCount();
  }

  protected setFilter(unreadOnly: boolean): void {
    if (this.unreadOnly() === unreadOnly) return;
    this.unreadOnly.set(unreadOnly);
    this.page.set(1);
    this.refresh();
  }

  protected markRead(item: NotificationItem): void {
    if (item.id === '' || this.isRead(item) || this.markingIds().has(item.id)) return;
    this.markingIds.update(ids => new Set(ids).add(item.id));
    this.api.patch<unknown>(`/notifications/${encodeURIComponent(String(item.id))}/read`, {}).subscribe({
      next: () => {
        this.notifications.update(items => items.map(row => row.id === item.id ? { ...row, lu: true, lue: true, read: true } : row));
        this.unreadCount.update(count => Math.max(0, count - 1));
        this.markingIds.update(ids => { const next = new Set(ids); next.delete(item.id); return next; });
        if (this.unreadOnly()) this.refresh();
      },
      error: (err: unknown) => {
        this.markingIds.update(ids => { const next = new Set(ids); next.delete(item.id); return next; });
        this.error.set(this.errorMessage(err));
      },
    });
  }

  protected markAllRead(): void {
    if (!this.unreadCount() || this.markingAll()) return;
    this.markingAll.set(true);
    this.api.patch<unknown>('/notifications/read-all', {}).subscribe({
      next: () => {
        this.notifications.update(items => items.map(item => ({ ...item, lu: true, lue: true, read: true })));
        this.unreadCount.set(0);
        this.markingAll.set(false);
        if (this.unreadOnly()) this.refresh();
      },
      error: (err: unknown) => { this.markingAll.set(false); this.error.set(this.errorMessage(err)); },
    });
  }

  protected changePage(delta: number): void {
    const next = this.page() + delta;
    if (next < 1 || next > this.lastPage()) return;
    this.page.set(next);
    this.refresh();
  }

  protected isRead(item: NotificationItem): boolean {
    return item.read_at != null || item.lu === true || item.lu === 1 || item.lu === '1' || item.lue === true || item.lue === 1 || item.lue === '1' || item.read === true;
  }

  protected title(item: NotificationItem): string {
    const event = item.evenement || item.type || '';
    const titles: Record<string, string> = {
      COURSE_ASSIGNEE: 'Nouvelle mission affectée',
      DEMANDE_VALIDEE: 'Demande validée',
      DEMANDE_SOUMISE: 'Nouvelle demande à traiter',
      DEMANDE_RESOUMISE: 'Demande modifiée à revalider',
      COURSE_DEMARREE: 'Mission démarrée',
      COURSE_TERMINEE: 'Mission terminée',
    };
    return item.titre || item.title || titles[event.toLocaleUpperCase()] || event.replace(/[._-]+/g, ' ') || 'Notification';
  }

  protected message(item: NotificationItem): string {
    return item.message || item.contenu || item.content || item.body || item.text || item.description || item.details
      || this.dataMessage(item.data)
      || (item.reference_demande ? `Référence ${item.reference_demande}` : 'Aucun détail supplémentaire.');
  }

  protected date(item: NotificationItem): string | null { return item.created_at || item.date || null; }

  protected openNotification(item: NotificationItem): void {
    if (!this.isRead(item)) this.markRead(item);
    void this.router.navigateByUrl(this.targetRoute(item));
  }

  private targetRoute(item: NotificationItem): string {
    const currentRoles = this.core.currentUser()?.roles?.map(role => role.nom.trim().toLocaleLowerCase()) ?? [];
    return notificationTargetRoute(item, currentRoles);
  }

  private loadUnreadCount(): void {
    this.api.get<unknown>('/notifications/unread-count').subscribe({
      next: response => this.unreadCount.set(this.parseCount(response)),
    });
  }

  private parsePage(response: unknown): NotificationPage {
    const root = this.record(response);
    const body = this.record(root['data']);
    const rawItems = Array.isArray(root['data']) ? root['data'] : Array.isArray(body['data']) ? body['data'] : Array.isArray(body['notifications']) ? body['notifications'] : Array.isArray(root['notifications']) ? root['notifications'] : [];
    const meta = this.record(root['meta'] ?? body['meta'] ?? body);
    const currentPage = this.number(meta['current_page'] ?? meta['currentPage'], this.page());
    return {
      items: rawItems.map((item, index) => {
        const row = this.record(item);
        const id = typeof row['id'] === 'string' || typeof row['id'] === 'number' ? row['id'] : '';
        return { ...row, id } as NotificationItem;
      }),
      currentPage,
      lastPage: Math.max(1, this.number(meta['last_page'] ?? meta['lastPage'], 1)),
      total: this.number(meta['total'], rawItems.length),
    };
  }

  private parseCount(response: unknown): number {
    const root = this.record(response);
    const data = this.record(root['data']);
    return Math.max(0, this.number(root['count'] ?? root['unread_count'] ?? data['count'] ?? data['unread_count'] ?? (typeof root['data'] === 'number' ? root['data'] : undefined), 0));
  }

  private dataMessage(data: Record<string, unknown> | null | undefined): string {
    if (!data) return '';
    const candidates = [data['message'], data['contenu'], data['content'], data['body'], data['text'], data['description'], data['details']];
    for (const candidate of candidates) {
      if (typeof candidate === 'string' && candidate.trim()) return candidate.trim();
    }
    const nested = this.record(data['notification'] ?? data['payload']);
    for (const key of ['message', 'contenu', 'content', 'body', 'text', 'description', 'details']) {
      const candidate = nested[key];
      if (typeof candidate === 'string' && candidate.trim()) return candidate.trim();
    }
    return '';
  }

  private record(value: unknown): Record<string, unknown> {
    return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
  }

  private number(value: unknown, fallback: number): number {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  private errorMessage(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) return 'Une erreur est survenue. Réessayez.';
    if (error.status === 0) return 'Le serveur API est injoignable.';
    if (error.status === 403) return 'Vous n’avez pas la permission de gérer ces notifications.';
    return error.error?.message || 'Impossible de traiter la demande. Réessayez.';
  }
}
