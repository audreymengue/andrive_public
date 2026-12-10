export interface NotificationNavigationItem {
  id?: string | number | null;
  url?: string | null;
  route?: string | null;
  action_url?: string | null;
  actionUrl?: string | null;
  demande_id?: string | number | null;
  request_id?: string | number | null;
  mission_id?: string | number | null;
  course_id?: string | number | null;
  signalement_id?: string | number | null;
  demande?: { id?: string | number | null } | null;
  mission?: { id?: string | number | null } | null;
  course?: { id?: string | number | null } | null;
  data?: Record<string, unknown> | null;
}

export function notificationTargetRoute(item: NotificationNavigationItem, roles: readonly string[]): string {
  const data = record(item.data);
  const demande = record(data['demande']);
  const mission = record(data['mission']);
  const course = record(data['course']);
  const signalement = record(data['signalement']);
  const normalizedRoles = new Set(roles.map((role) => role.trim().toLocaleLowerCase()));
  const isManager = normalizedRoles.has('dag') || normalizedRoles.has('super_admin');
  const isDriver = !isManager && (normalizedRoles.has('chauffeur') || normalizedRoles.has('pool_chauffeur'));
  const isRequester = normalizedRoles.has('agent') || normalizedRoles.has('demandeur');

  const signalementId = firstId(item.signalement_id, data['signalement_id'], signalement['id']);
  if (signalementId && isManager) {
    return `/dashboard/gestion/alertes?signalement_id=${encodeURIComponent(signalementId)}`;
  }
  if (signalementId && isDriver) {
    return '/dashboard/missions/signalement';
  }

  const demandeId = firstId(
    item.demande_id,
    item.request_id,
    item.demande?.id,
    data['demande_id'],
    data['request_id'],
    demande['id'],
  );
  const courseId = firstId(
    item.mission_id,
    item.course_id,
    item.mission?.id,
    item.course?.id,
    data['mission_id'],
    data['course_id'],
    data['course_preparation_id'],
    mission['id'],
    course['id'],
  );

  if (isDriver && courseId) {
    return `/dashboard/missions/${encodeURIComponent(courseId)}`;
  }
  if (demandeId && isManager) {
    return `/dashboard/gestion/demandes?demande_id=${encodeURIComponent(demandeId)}`;
  }
  if (demandeId && isRequester) {
    return `/dashboard/demandes/${encodeURIComponent(demandeId)}`;
  }
  if (courseId && isManager) {
    return `/dashboard/gestion/courses/${encodeURIComponent(courseId)}`;
  }

  const explicitRoute = [
    item.url, item.route, item.action_url, item.actionUrl,
    data['url'], data['route'], data['action_url'], data['actionUrl'],
  ].find((value) => typeof value === 'string' && value.trim());
  const detailRoute = internalDetailRoute(explicitRoute);
  if (detailRoute) return detailRoute;

  return '/dashboard';
}

function internalDetailRoute(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const route = value.trim();
  if (/^https?:\/\//i.test(route) || route.startsWith('//')) return null;
  const normalized = route.startsWith('/') ? route : `/${route}`;
  if (!/^\/dashboard(\/|$)/.test(normalized)) return null;

  const path = normalized.split(/[?#]/, 1)[0].replace(/\/$/, '');
  if (/^\/dashboard\/gestion\/alertes$/.test(path)) {
    return /[?&]signalement_id=[^&]+/.test(normalized) ? normalized : null;
  }
  if (/^\/dashboard\/demandes\/(?!historique$|suivi$|transport$)[^/]+$/.test(path)) return normalized;
  if (/^\/dashboard\/gestion\/courses\/(?!brouillons$|nouvelle$)[^/]+$/.test(path)) return normalized;
  if (/^\/dashboard\/missions\/(?!historique$|planifiees$|signalement$)[^/]+$/.test(path)) return normalized;
  return null;
}

function firstId(...values: unknown[]): string | null {
  const value = values.find((candidate) =>
    (typeof candidate === 'string' && candidate.trim().length > 0)
    || (typeof candidate === 'number' && Number.isFinite(candidate)),
  );
  return value === undefined || value === null ? null : String(value);
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
}
