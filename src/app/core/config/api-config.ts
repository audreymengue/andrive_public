import { environment } from '../../../environments/environment';

declare global {
  interface Window {
    __APP_CONFIG__?: { apiUrl?: string };
  }
}

/** API endpoint configurable au déploiement sans reconstruire l'application. */
export function getApiUrl(): string {
  const runtimeUrl = typeof window !== 'undefined' ? window.__APP_CONFIG__?.apiUrl : undefined;
  return (runtimeUrl || environment.apiUrl).replace(/\/+$/, '');
}
