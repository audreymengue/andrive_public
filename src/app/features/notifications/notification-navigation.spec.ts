import { describe, expect, it } from 'vitest';
import { notificationTargetRoute } from './notification-navigation';

describe('notificationTargetRoute', () => {
  it('opens the exact request for a requester', () => {
    expect(notificationTargetRoute({ demande_id: 24, course_id: 33 }, ['demandeur']))
      .toBe('/dashboard/demandes/24');
  });

  it('filters the DAG treatment list to the notified request', () => {
    expect(notificationTargetRoute({ demande_id: 24 }, ['dag']))
      .toBe('/dashboard/gestion/demandes?demande_id=24');
  });

  it('opens the assigned course for a driver when a request is also attached', () => {
    expect(notificationTargetRoute({ demande_id: 24, course_id: 33 }, ['chauffeur']))
      .toBe('/dashboard/missions/33');
  });

  it('filters DAG alerts to the notified signalement', () => {
    expect(notificationTargetRoute({ signalement_id: 91 }, ['dag']))
      .toBe('/dashboard/gestion/alertes?signalement_id=91');
  });

  it('falls back to the dashboard for an unlinked notification', () => {
    expect(notificationTargetRoute({}, ['demandeur'])).toBe('/dashboard');
  });
});
