# DigitalisationPoolChauffeur

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.8.

## Prise en main du code

Ce guide décrit où chercher avant de modifier l’application. Il documente le code actuel sans en changer le fonctionnement.

### Dossiers principaux

```text
src/
├── app/
│   ├── app.routes.ts          # table de routes principale
│   ├── core/                  # API, authentification, rôles, menu, guards
│   ├── features/              # écrans regroupés par domaine fonctionnel
│   ├── layout/                # structure commune et navigation latérale
│   └── shared/                # composants et outils réutilisés
├── environments/             # URL API par environnement
├── styles.scss                # styles globaux
└── ...
public/                        # images et ressources servies telles quelles
```

### Où chercher ?

- `src/app/core/services/api.service.ts` centralise les requêtes HTTP et les erreurs API.
- `src/app/core/config/api-config.ts` choisit l’adresse API : `window.__APP_CONFIG__.apiUrl` au déploiement prévaut sur `src/environments/`.
- `src/app/core/interceptors/http.interceptor.ts` ajoute le jeton Bearer aux requêtes vers cette API.
- `src/app/core/services/auth.service.ts` gère la connexion et le profil courant ; `core.service.ts` conserve l’état de session.
- `src/app/core/config/menu.ts` définit les rubriques ; `core/services/menu.service.ts` filtre le menu selon les rôles et permissions.
- `src/app/core/guards/` contient les contrôles de connexion, de rôle et de changement de mot de passe.
- `src/app/layout/main-layout/` contient la barre latérale, le contenu, le pied de page et le `router-outlet`.
- `src/app/shared/components/` regroupe les composants réutilisés, dont le menu et la cloche de notifications.

Les domaines fonctionnels se trouvent dans `src/app/features/` :

| Dossier | Responsabilité |
| --- | --- |
| `auth/` | Connexion et routes d’authentification |
| `administration/` | Comptes, rôles, permissions et paramétrage super administrateur |
| `demandes/` | Formulaire, suivi, historique et détails des demandes |
| `backoffice/` | Traitement DAG, chauffeurs, véhicules, courses, alertes et missions chauffeur |
| `notifications/` | Centre de notifications et navigation vers l’élément notifié |
| `dashboard/` | Tableau de bord et indicateurs |

Les pages suivent généralement le trio `*.page.ts`, `*.page.html`, `*.page.scss`. Les services applicatifs sont centralisés dans `src/app/core/services/` et les pages les consomment depuis leur fonctionnalité. Les modèles métier restent dans le dossier `models/` de leur fonctionnalité.

### Routes actives

`src/app/app.routes.ts` est le point d’entrée du routeur. Il charge à la demande les routes propres aux fonctionnalités. Le tableau de bord, les demandes, les notifications, la gestion DAG et les missions chauffeur gardent leurs préfixes sous `/dashboard`.

| Espace | Fichier de routes | Pages principales |
| --- | --- | --- |
| Authentification | `features/auth/routes.ts` | `/login` |
| Demandeur | `features/demandes/routes.ts` | `/dashboard/demandes/transport`, `/dashboard/demandes/historique`, `/dashboard/demandes/suivi`, `/dashboard/demandes/:id` |
| DAG | `features/backoffice/routes.ts` (`GESTION_ROUTES`) | `/dashboard/gestion/demandes`, `/dashboard/gestion/demandes/historique`, `/dashboard/gestion/courses/*`, `/dashboard/gestion/chauffeurs`, `/dashboard/gestion/parc-automobile`, `/dashboard/gestion/alertes` |
| Chauffeur | `features/backoffice/routes.ts` (`MISSIONS_ROUTES`) | `/dashboard/missions/planifiees`, `/dashboard/missions/historique`, `/dashboard/missions/signalement`, `/dashboard/missions/:id` |
| Super administrateur | `features/administration/routes.ts` | `/administration/parametrage`, `/administration/list-users`, `/administration/list-role`, `/administration/list-permission` |
| Tableau de bord | `features/dashboard/routes.ts` | `/dashboard` |
| Notifications | `features/notifications/routes.ts` | `/dashboard/notifications` |

Les rôles autorisés sont définis dans `data.roles` sur les routes et contrôlés par `RoleGuard`. Le menu est filtré séparément. Le backend doit aussi autoriser chaque endpoint : le guard frontend ne remplace pas les permissions API.

Chaque fonctionnalité expose son propre fichier `routes.ts`, raccordé depuis `app.routes.ts` par `loadChildren`. Les pages restent chargées avec `loadComponent`, ce qui conserve leur chargement différé.

### Parcours d’un appel API

1. Une page ou un service de domaine appelle `ApiService` avec un chemin relatif, par exemple `'/traitement/demandes'`.
2. `ApiService` préfixe l’URL retournée par `getApiUrl()`.
3. L’intercepteur ajoute le jeton de session aux requêtes vers cette URL.
4. Le backend doit être démarré et son CORS doit autoriser l’origine du frontend.

Ne pas recopier l’adresse de l’API dans les pages ou services : la configurer une seule fois via `window.__APP_CONFIG__.apiUrl` ou l’environnement. Pour une erreur 403, vérifier le rôle, le code de permission et l’endpoint API correspondant. Le traitement DAG utilise les routes `/traitement/...` ; les demandes personnelles utilisent les routes de demandeur.

### Ajouter ou modifier une page

1. Repérer le domaine concerné dans `features/` et réutiliser son service s’il existe.
2. Modifier ensemble la page `.ts`, son template `.html` et ses styles `.scss`.
3. Ajouter la route au fichier réellement chargé par `app.routes.ts`.
4. Définir les rôles de l’interface sur la route et vérifier les permissions backend.
5. Pour un nouvel écran de navigation, mettre aussi à jour `core/config/menu.ts` si nécessaire.
6. Ne mettre aucun jeton ou secret dans le frontend.

### Diagnostic rapide

- Page introuvable : contrôler l’URL et la table de routes active.
- Menu absent : contrôler `core/config/menu.ts`, le rôle et les permissions renvoyés par `/me`.
- Réponse 401 : contrôler la session et le jeton.
- Réponse 403 : contrôler le rôle, la permission et l’endpoint API.
- Erreur réseau ou CORS : contrôler l’URL API, le démarrage du backend et sa configuration CORS.
- Styles inattendus : regarder les styles de la page, puis `src/styles.scss` et `layout/main-layout/main-layout.scss`.

## Development server

To start a local development server, run:

```bash
ng serve
```

## Configuration de l'API

L'URL par défaut est `http://127.0.0.1:8000/api`. Pour pointer l'application vers
une autre API sans la reconstruire, définir `window.__APP_CONFIG__.apiUrl` avant
le chargement Angular dans `src/index.html` ou dans le serveur qui sert le site :

```html
<script>window.__APP_CONFIG__ = { apiUrl: 'https://api.example.com/api' };</script>
```

Les appels aux API d'authentification, demandes, transport, parc automobile et
administration utilisent cette URL. Le jeton Bearer est ajouté automatiquement
aux appels vers cette API. L'API doit être démarrée et autoriser l'origine du
frontend (CORS) pour que les écrans puissent charger leurs données.

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
