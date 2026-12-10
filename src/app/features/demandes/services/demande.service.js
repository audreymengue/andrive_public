import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { getApiUrl } from '../../../core/config/api-config';
import * as i0 from "@angular/core";
export class DemandeService {
    http = inject(HttpClient);
    chargerDirections() {
        return this.http.get(`${getApiUrl()}/directions`, {
            params: new HttpParams().set('page', 1).set('per_page', 100),
        });
    }
    /** Services rattachés à une direction. */
    chargerServices(directionId) {
        return this.http.get(`${getApiUrl()}/services`, {
            params: new HttpParams()
                .set('direction_id', directionId)
                .set('page', 1)
                .set('per_page', 100),
        });
    }
    chargerTypesSortie() {
        return this.http.get(`${getApiUrl()}/types-sortie`);
    }
    chargerEntitesGeographiques() {
        return this.http.get(`${getApiUrl()}/entites-geographiques`);
    }
    creer(payload) {
        return this.http.post(`${getApiUrl()}/demandes`, payload, { timeout: 30_000 });
    }
    soumettre(id) {
        return this.http.post(`${getApiUrl()}/demandes/${id}/soumission`, {}, { timeout: 30_000 });
    }
    static ɵfac = function DemandeService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || DemandeService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: DemandeService, factory: DemandeService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(DemandeService, [{
        type: Injectable,
        args: [{
                providedIn: 'root',
            }]
    }], null, null); })();
