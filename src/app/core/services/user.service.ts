import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

import { getApiUrl } from '../config/api-config';
import { environment } from '../../../environments/environment';
import { Paginated, Role, User, UserPayload } from '../../features/administration/models/user.model';
import { MOCK_ROLES } from './role.service';

interface Item<T> {
  data: T;
}

type CreatedUserData = User | { user: User; temporary_password?: string };

interface CreatedUserItem {
  data: CreatedUserData;
}

export interface CreatedUserResult {
  user: User;
  temporary_password?: string;
}

export interface UserQuery {
  search?: string;
  page?: number;
  perPage?: number;
  role?: string;
  statut?: 'ACTIF' | 'INACTIF';
}

export interface RevealedTemporaryPassword {
  temporary_password: string;
  password_generation: number;
}

export interface ResetPasswordResult {
  must_change_password: boolean;
  temporary_password_available: boolean;
  password_generation: number;
  lock_version: number;
}

// ---------- Données fictives ----------
const NOMS = ['MARTIN', 'DURAND', 'BANK', 'COJOE', 'DERAN', 'BBRIT', 'NDONG', 'OBAME', 'MOUSSAVOU', 'ONDO', 'ELLA', 'ASSOUMOU', 'MBA', 'NZAMBA', 'BOULINGUI'];
const PRENOMS = ['Jean', 'Pierre', 'Mark', 'Marie', 'Alice', 'Paul', 'Sophie', 'Kevin', 'Léa', 'Patrick', 'Clarisse', 'Eric', 'Nadège', 'Hervé', 'Sylvie'];

function buildMockUsers(): User[] {
  const users: User[] = [];
  for (let i = 1; i <= 150; i++) {
    const nom = NOMS[i % NOMS.length];
    const prenom = PRENOMS[(i * 3) % PRENOMS.length];
    const login = i % 4 === 0 ? `chauffeur${(i % 5) + 1}` : 'admin';
    const roleIndex = i % 3 === 0 ? 2 : i % 3 === 1 ? 0 : 1; // chauffeur / super_admin / agent
    users.push({
      id: i,
      nom,
      prenom,
      email: `${login}${i}@aninf.ga`,
      statut: i % 5 === 0 ? 'INACTIF' : 'ACTIF',
      must_change_password: i % 7 === 0,
      direction_id: (i % 6) + 1,
      roles: [MOCK_ROLES[roleIndex]],
    });
  }
  return users;
}

let MOCK_USERS: User[] = buildMockUsers();
let nextId = MOCK_USERS.length + 1;

/**
 * Accès à l'API Laravel. Endpoints confirmés par la documentation :
 *   GET    /users?search=&page=&per_page=
 *   GET    /users/{id}
 *   POST   /users                          { nom, prenom, email, direction_id }
 *   PUT    /users/{id}                     idem, champs optionnels
 *   PATCH  /users/{id}/activate            sans corps
 *   PATCH  /users/{id}/deactivate          sans corps
 *   PUT    /users/{id}/roles               { role_ids: number[] }
 *   POST   /users/{id}/reset-password      sans corps
 *
 * Tant que environment.useMockData vaut true, ces méthodes travaillent
 * sur un tableau en mémoire (MOCK_USERS) au lieu d'appeler l'API.
 */
@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly base = `${getApiUrl()}/users`;

  list(query: UserQuery = {}): Observable<Paginated<User>> {
    if (environment.useMockData) {
      const page = query.page ?? 1;
      const perPage = query.perPage ?? 20;
      const search = query.search?.trim().toLowerCase();
      const filtered = search
        ? MOCK_USERS.filter((u) =>
            `${u.nom} ${u.prenom} ${u.email}`.toLowerCase().includes(search),
          )
        : MOCK_USERS;
      const roleFiltered = query.role ? filtered.filter((user) => user.roles.some((role) => (role.nom ?? role.name) === query.role)) : filtered;
      const statusFiltered = query.statut ? roleFiltered.filter((user) => user.statut === query.statut) : roleFiltered;
      const start = (page - 1) * perPage;
      const data = statusFiltered.slice(start, start + perPage);
      return of({
        data,
        meta: {
          current_page: page,
          per_page: perPage,
          total: statusFiltered.length,
          last_page: Math.max(1, Math.ceil(statusFiltered.length / perPage)),
        },
      }).pipe(delay(200));
    }

    let params = new HttpParams()
      .set('page', query.page ?? 1)
      .set('per_page', query.perPage ?? 20);
    const search = query.search?.trim();
    if (search) {
      params = params.set('search', search);
    }
    if (query.role) params = params.set('role', query.role);
    if (query.statut) params = params.set('statut', query.statut);
    return this.http.get<Paginated<User>>(this.base, { params });
  }

  get(id: number): Observable<User> {
    if (environment.useMockData) {
      const found = MOCK_USERS.find((u) => u.id === id);
      if (!found) {
        return of(undefined as unknown as User).pipe(
          delay(200),
          map(() => {
            throw new Error('not found');
          }),
        );
      }
      return of(found).pipe(delay(200));
    }
    return this.http.get<Item<User>>(`${this.base}/${id}`).pipe(map((r) => r.data));
  }

  create(payload: UserPayload): Observable<CreatedUserResult> {
    if (environment.useMockData) {
      const created: User = {
        id: nextId++,
        nom: payload.nom,
        prenom: payload.prenom,
        email: payload.email,
        statut: 'ACTIF',
        must_change_password: true,
        direction_id: payload.direction_id,
        roles: [],
      };
      MOCK_USERS = [created, ...MOCK_USERS];
      return of({ user: created, temporary_password: '' }).pipe(delay(250));
    }
    return this.http.post<CreatedUserItem>(this.base, payload, { headers: this.commandHeaders() }).pipe(
      map(({ data }) => {
        if ('user' in data && data.user) {
          return { user: data.user, temporary_password: data.temporary_password };
        }

        // Le backend Laravel renvoie parfois l’utilisateur directement dans `data`.
        return { user: data as User };
      }),
    );
  }

  update(id: number, payload: UserPayload, options?: { version: number; motif: string }): Observable<User> {
    if (environment.useMockData) {
      MOCK_USERS = MOCK_USERS.map((u) => (u.id === id ? { ...u, ...payload } : u));
      return of(MOCK_USERS.find((u) => u.id === id)!).pipe(delay(250));
    }
    return this.http.put<Item<User>>(`${this.base}/${id}`, {
      ...payload,
      ...(options ? { version_attendue: options.version, motif: options.motif } : {}),
    }, { headers: options ? this.commandHeaders() : undefined }).pipe(map((r) => r.data));
  }

  activate(id: number, options?: { version: number; motif: string }): Observable<User> {
    if (environment.useMockData) {
      MOCK_USERS = MOCK_USERS.map((u) => (u.id === id ? { ...u, statut: 'ACTIF' } : u));
      return of(MOCK_USERS.find((u) => u.id === id)!).pipe(delay(200));
    }
    const body = options ? { version_attendue: options.version, motif: options.motif } : {};
    return this.http.patch<Item<User>>(`${this.base}/${id}/activate`, body, { headers: options ? this.commandHeaders() : undefined }).pipe(map((r) => r.data));
  }

  deactivate(id: number, options?: { version?: number; motif?: string }): Observable<User> {
    if (environment.useMockData) {
      MOCK_USERS = MOCK_USERS.map((u) => (u.id === id ? { ...u, statut: 'INACTIF' } : u));
      return of(MOCK_USERS.find((u) => u.id === id)!).pipe(delay(200));
    }
    const body = options ? { version_attendue: options.version, motif: options.motif } : {};
    return this.http.patch<Item<User>>(`${this.base}/${id}/deactivate`, body, { headers: options ? this.commandHeaders() : undefined }).pipe(map((r) => r.data));
  }

  assignRoles(id: number, roleIds: number[], options?: { version: number; motif: string; currentPassword?: string }): Observable<User> {
    if (environment.useMockData) {
      const roles: Role[] = MOCK_ROLES.filter((r) => roleIds.includes(r.id));
      MOCK_USERS = MOCK_USERS.map((u) => (u.id === id ? { ...u, roles } : u));
      return of(MOCK_USERS.find((u) => u.id === id)!).pipe(delay(200));
    }
    return this.http
      .put<Item<User>>(`${this.base}/${id}/roles`, { role_ids: roleIds, ...(options ? { version_attendue: options.version, motif: options.motif, ...(options.currentPassword ? { actor_password: options.currentPassword } : {}) } : {}) }, { headers: options ? this.commandHeaders() : undefined })
      .pipe(map((r) => r.data));
  }

  revealTemporaryPassword(id: number, passwordGeneration: number, lockVersion: number, currentPassword: string, motif: string): Observable<RevealedTemporaryPassword> {
    return this.http.post<{ data: RevealedTemporaryPassword }>(`${this.base}/${id}/temporary-password/reveal`, {
      version_attendue: lockVersion,
      password_generation: passwordGeneration,
      current_password: currentPassword,
      motif,
    }).pipe(map((response) => response.data));
  }

  private commandHeaders(): HttpHeaders {
    return new HttpHeaders({ 'Idempotency-Key': globalThis.crypto.randomUUID() });
  }

  resetPassword(id: number, options?: { version: number; motif: string; currentPassword: string }): Observable<ResetPasswordResult> {
    if (environment.useMockData) {
      MOCK_USERS = MOCK_USERS.map((u) => (u.id === id ? { ...u, must_change_password: true } : u));
      const user = MOCK_USERS.find((u) => u.id === id)!;
      return of({
        must_change_password: true,
        temporary_password_available: true,
        password_generation: user.password_generation ?? 1,
        lock_version: user.lock_version ?? 0,
      }).pipe(delay(200));
    }
    return this.http
      .post<Item<ResetPasswordResult>>(`${this.base}/${id}/reset-password`, options ? {
        version_attendue: options.version,
        motif: options.motif,
        actor_password: options.currentPassword,
      } : {}, { headers: options ? this.commandHeaders() : undefined })
      .pipe(map((r) => r.data));
  }
}
