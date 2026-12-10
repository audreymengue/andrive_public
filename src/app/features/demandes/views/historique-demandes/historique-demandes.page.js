import { ChangeDetectionStrategy, Component, inject, signal, } from '@angular/core';
import { CommonModule, Location, DatePipe } from '@angular/common';
import { HttpParams } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, catchError } from 'rxjs/operators';
import { of, timer } from 'rxjs';
import { ApiService } from '@/core/services/api.service';
import { CoreService } from '@/core/services/core.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
const _forTrack0 = ($index, $item) => $item.id;
function HistoriqueDemandesPage_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 11);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.annulationSucces());
} }
function HistoriqueDemandesPage_Conditional_19_For_6_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 24)(1, "div")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "button", 25);
    i0.ɵɵlistener("click", function HistoriqueDemandesPage_Conditional_19_For_6_Template_button_click_6_listener() { const notification_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.ouvrirNotificationValidation(notification_r3)); });
    i0.ɵɵtext(7, "Consulter");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const notification_r3 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(notification_r3.reference_demande || "Demande de transport");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(notification_r3.message || "Votre demande a \u00E9t\u00E9 valid\u00E9e par la DAG.");
} }
function HistoriqueDemandesPage_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 12)(1, "header");
    i0.ɵɵelement(2, "i", 23);
    i0.ɵɵelementStart(3, "h2");
    i0.ɵɵtext(4, "Demandes valid\u00E9es");
    i0.ɵɵelementEnd()();
    i0.ɵɵrepeaterCreate(5, HistoriqueDemandesPage_Conditional_19_For_6_Template, 8, 2, "article", 24, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵrepeater(ctx_r0.validationNotifications());
} }
function HistoriqueDemandesPage_Conditional_25_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 18)(1, "p");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 26);
    i0.ɵɵlistener("click", function HistoriqueDemandesPage_Conditional_25_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.chargerDemandes()); });
    i0.ɵɵtext(4, "R\u00E9essayer");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx);
} }
function HistoriqueDemandesPage_Conditional_26_For_21_Conditional_25_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 48);
    i0.ɵɵlistener("click", function HistoriqueDemandesPage_Conditional_26_For_21_Conditional_25_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r8); const d_r7 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.demanderAnnulation(d_r7)); });
    i0.ɵɵelement(1, "i", 49);
    i0.ɵɵtext(2, " Annuler ");
    i0.ɵɵelementEnd();
} }
function HistoriqueDemandesPage_Conditional_26_For_21_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "div", 37)(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(5, "td")(6, "div", 38);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "td")(9, "div", 39)(10, "span");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(12, "td")(13, "div", 40);
    i0.ɵɵtext(14);
    i0.ɵɵpipe(15, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "td")(17, "span", 41);
    i0.ɵɵelement(18, "span", 42);
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(20, "td", 43)(21, "div", 44)(22, "button", 45);
    i0.ɵɵlistener("click", function HistoriqueDemandesPage_Conditional_26_For_21_Template_button_click_22_listener() { const d_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.voirDetail(d_r7)); });
    i0.ɵɵelement(23, "i", 46);
    i0.ɵɵtext(24, " D\u00E9tail ");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(25, HistoriqueDemandesPage_Conditional_26_For_21_Conditional_25_Template, 3, 0, "button", 47);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const d_r7 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(d_r7.reference);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(d_r7.motif);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.getDestinationLabel(d_r7));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind2(15, 7, d_r7.date_depart, "dd/MM/yyyy"), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngClass", ctx_r0.getStatutBadgeClass(d_r7.statut));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.getStatutLabel(d_r7.statut), " ");
    i0.ɵɵadvance(6);
    i0.ɵɵconditional(ctx_r0.suiviMode && ctx_r0.peutAnnuler(d_r7) ? 25 : -1);
} }
function HistoriqueDemandesPage_Conditional_26_ForEmpty_22_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 50);
    i0.ɵɵtext(2, "Aucune demande trouv\u00E9e.");
    i0.ɵɵelementEnd()();
} }
function HistoriqueDemandesPage_Conditional_26_ForEmpty_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, HistoriqueDemandesPage_Conditional_26_ForEmpty_22_Conditional_0_Template, 3, 0, "tr");
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(!ctx_r0.loading() ? 0 : -1);
} }
function HistoriqueDemandesPage_Conditional_26_Conditional_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.total(), " demande(s) au total ");
} }
function HistoriqueDemandesPage_Conditional_26_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0, " Aucun r\u00E9sultat ");
} }
function HistoriqueDemandesPage_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 19)(1, "div", 27)(2, "table", 28)(3, "thead")(4, "tr")(5, "th", 29);
    i0.ɵɵtext(6, "N\u00B0 Demande");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "th", 29);
    i0.ɵɵtext(8, "Objet");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "th", 29);
    i0.ɵɵtext(10, "Destination ");
    i0.ɵɵelementStart(11, "span", 30);
    i0.ɵɵtext(12, "adresse");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "th", 29);
    i0.ɵɵtext(14, "Date de d\u00E9part");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "th", 29);
    i0.ɵɵtext(16, "Statut");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "th", 31);
    i0.ɵɵtext(18, "Actions");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(19, "tbody");
    i0.ɵɵrepeaterCreate(20, HistoriqueDemandesPage_Conditional_26_For_21_Template, 26, 10, "tr", null, _forTrack0, false, HistoriqueDemandesPage_Conditional_26_ForEmpty_22_Template, 1, 1);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(23, "footer", 32)(24, "span", 33);
    i0.ɵɵconditionalCreate(25, HistoriqueDemandesPage_Conditional_26_Conditional_25_Template, 1, 1)(26, HistoriqueDemandesPage_Conditional_26_Conditional_26_Template, 1, 0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "div", 34)(28, "button", 35);
    i0.ɵɵlistener("click", function HistoriqueDemandesPage_Conditional_26_Template_button_click_28_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.changerPage(ctx_r0.page() - 1)); });
    i0.ɵɵtext(29, "\u2039");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "button", 36);
    i0.ɵɵtext(31);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "button", 35);
    i0.ɵɵlistener("click", function HistoriqueDemandesPage_Conditional_26_Template_button_click_32_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.changerPage(ctx_r0.page() + 1)); });
    i0.ɵɵtext(33, "\u203A");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵattribute("aria-busy", ctx_r0.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("is-loading", ctx_r0.loading());
    i0.ɵɵadvance(18);
    i0.ɵɵrepeater(ctx_r0.demandes());
    i0.ɵɵadvance(5);
    i0.ɵɵconditional(ctx_r0.total() > 0 ? 25 : 26);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.page() <= 1 || ctx_r0.loading());
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.page());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.page() >= ctx_r0.lastPage() || ctx_r0.loading());
} }
function HistoriqueDemandesPage_Conditional_29_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 56);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.annulationErreur());
} }
function HistoriqueDemandesPage_Conditional_29_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 51);
    i0.ɵɵlistener("click", function HistoriqueDemandesPage_Conditional_29_Template_div_click_0_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.fermerAnnulation()); });
    i0.ɵɵelementStart(1, "section", 52);
    i0.ɵɵlistener("click", function HistoriqueDemandesPage_Conditional_29_Template_section_click_1_listener($event) { return $event.stopPropagation(); });
    i0.ɵɵelementStart(2, "h2", 53);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5, "Cette demande passera au statut \u00AB Annul\u00E9e \u00BB. Indiquez le motif pour confirmer.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "label", 54);
    i0.ɵɵtext(7, "Motif de l\u2019annulation");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "textarea", 55);
    i0.ɵɵlistener("input", function HistoriqueDemandesPage_Conditional_29_Template_textarea_input_8_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.motifAnnulation.set($event.target.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(9, HistoriqueDemandesPage_Conditional_29_Conditional_9_Template, 2, 1, "p", 56);
    i0.ɵɵelementStart(10, "div", 57)(11, "button", 58);
    i0.ɵɵlistener("click", function HistoriqueDemandesPage_Conditional_29_Template_button_click_11_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.fermerAnnulation()); });
    i0.ɵɵtext(12, "Retour");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "button", 59);
    i0.ɵɵlistener("click", function HistoriqueDemandesPage_Conditional_29_Template_button_click_13_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.confirmerAnnulation()); });
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("Annuler la demande ", ctx.reference, " ?");
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("value", ctx_r0.motifAnnulation());
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.annulationErreur() ? 9 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.annulationEnCours());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.annulationEnCours() || !ctx_r0.motifAnnulation().trim());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.annulationEnCours() ? "Annulation\u2026" : "Confirmer l\u2019annulation");
} }
export class HistoriqueDemandesPage {
    apiService = inject(ApiService);
    coreService = inject(CoreService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    location = inject(Location);
    filterForm = new FormGroup({
        search: new FormControl('', { nonNullable: true }),
    });
    demandes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "demandes" }] : /* istanbul ignore next */ []));
    validationNotifications = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "validationNotifications" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    error = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    title = this.route.snapshot.data['title'] ?? 'Suivi de mes demandes';
    suiviMode = this.route.snapshot.url.at(-1)?.path === 'suivi';
    annulationCible = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "annulationCible" }] : /* istanbul ignore next */ []));
    motifAnnulation = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "motifAnnulation" }] : /* istanbul ignore next */ []));
    annulationErreur = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "annulationErreur" }] : /* istanbul ignore next */ []));
    annulationSucces = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "annulationSucces" }] : /* istanbul ignore next */ []));
    annulationEnCours = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "annulationEnCours" }] : /* istanbul ignore next */ []));
    page = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    perPage = 10;
    total = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    lastPage = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "lastPage" }] : /* istanbul ignore next */ []));
    constructor() {
        if (this.suiviMode) {
            timer(30_000, 30_000)
                .pipe(takeUntilDestroyed())
                .subscribe(() => this.chargerNotificationsValidation());
        }
        this.filterForm.valueChanges
            .pipe(debounceTime(300), distinctUntilChanged(), takeUntilDestroyed())
            .subscribe(() => {
            this.page.set(1);
            this.chargerDemandes();
        });
    }
    ngOnInit() {
        this.chargerDemandes();
        if (this.suiviMode)
            this.chargerNotificationsValidation();
    }
    chargerNotificationsValidation() {
        const params = new HttpParams().set('page', 1).set('per_page', 100).set('non_lues', true);
        this.apiService.get('/notifications', { params }).subscribe({
            next: (response) => {
                const rows = Array.isArray(response?.data) ? response.data : [];
                this.validationNotifications.set(rows.flatMap((value) => {
                    if (!value || typeof value !== 'object')
                        return [];
                    const row = value;
                    const event = String(row['evenement'] ?? '').toLocaleUpperCase();
                    const id = row['id'];
                    const demandeId = Number(row['demande_id']);
                    if (event !== 'DEMANDE_VALIDEE' || (typeof id !== 'string' && typeof id !== 'number') || !Number.isFinite(demandeId))
                        return [];
                    return [{
                            id,
                            demande_id: demandeId,
                            reference_demande: typeof row['reference_demande'] === 'string' ? row['reference_demande'] : null,
                            message: typeof row['message'] === 'string' ? row['message'] : null,
                            created_at: typeof row['created_at'] === 'string' ? row['created_at'] : null,
                        }];
                }));
            },
        });
    }
    ouvrirNotificationValidation(notification) {
        this.validationNotifications.update(rows => rows.filter(row => row.id !== notification.id));
        const ouvrirDemande = () => void this.router.navigate(['/dashboard/demandes', notification.demande_id]);
        this.apiService.patch(`/notifications/${encodeURIComponent(String(notification.id))}/read`, {}).subscribe({
            next: ouvrirDemande,
            error: ouvrirDemande,
        });
    }
    chargerDemandes() {
        this.loading.set(true);
        this.error.set(null);
        const formValues = this.filterForm.value;
        const queryParams = {
            page: this.page(),
            per_page: this.perPage,
        };
        // L'API renvoie par défaut toutes les demandes aux super-admins.
        // L'historique personnel précise donc l'utilisateur connecté.
        const demandeurId = this.coreService.currentUser()?.id;
        if (demandeurId) {
            queryParams.demandeur_id = demandeurId;
        }
        if (formValues.search) {
            queryParams.search = formValues.search;
        }
        this.apiService.get('/demandes', { params: queryParams })
            .pipe(catchError((err) => {
            this.loading.set(false);
            this.error.set("Impossible de récupérer l'historique de vos demandes depuis le serveur.");
            console.error('Erreur API Laravel :', err);
            return of({ data: [], meta: { current_page: 1, per_page: 10, total: 0, last_page: 1 } });
        }))
            .subscribe((res) => {
            const listData = res?.data ?? res;
            console.log('Données reçues de l’API :', listData); // Utile pour inspecter la structure exacte des destinations
            this.demandes.set(Array.isArray(listData) ? listData : []);
            this.total.set(res?.meta?.total ?? listData.length);
            this.lastPage.set(Math.max(1, res?.meta?.last_page ?? 1));
            this.loading.set(false);
        });
    }
    /**
     * Analyse toutes les variantes possibles de l'API pour récupérer la destination
     */
    getDestinationLabel(demande) {
        // 1. Si un tableau de destinations existe et contient des éléments
        if (demande.destinations && demande.destinations.length > 0) {
            const dest = demande.destinations[0];
            if (typeof dest === 'string')
                return dest;
            const entite = dest.entite_geographique ?? dest.entiteGeographique;
            return entite?.adresse || dest.adresse || dest.libelle || dest.nom || dest.quartier || 'Destination non spécifiée';
        }
        // 2. Si une destination simple existe
        if (demande.destination) {
            if (typeof demande.destination === 'string')
                return demande.destination;
            return demande.destination.adresse || demande.destination.libelle || demande.destination.nom || 'Destination non spécifiée';
        }
        // 3. Repli sur l'adresse de retour
        if (demande.adresse_retour?.adresse) {
            return demande.adresse_retour.adresse;
        }
        return 'Non spécifiée';
    }
    retourEnArriere() {
        this.location.back();
    }
    nouvelleDemande() {
        this.router.navigate(['/dashboard/demandes/transport']);
    }
    voirDetail(demande) {
        this.router.navigate(['/dashboard/demandes', demande.id]);
    }
    peutAnnuler(demande) {
        return ['BROUILLON', 'EN_ATTENTE', 'REVALIDATION_REQUISE', 'VALIDEE'].includes(demande.statut?.toUpperCase());
    }
    demanderAnnulation(demande) {
        this.annulationCible.set(demande);
        this.motifAnnulation.set('');
        this.annulationErreur.set('');
    }
    fermerAnnulation() {
        if (this.annulationEnCours())
            return;
        this.annulationCible.set(null);
        this.annulationErreur.set('');
    }
    confirmerAnnulation() {
        const demande = this.annulationCible();
        const motif = this.motifAnnulation().trim();
        if (!demande || !motif || this.annulationEnCours()) {
            this.annulationErreur.set('Veuillez indiquer le motif de l’annulation.');
            return;
        }
        this.annulationEnCours.set(true);
        this.annulationErreur.set('');
        this.apiService.post(`/demandes/${demande.id}/annulation`, { motif }).subscribe({
            next: () => {
                this.demandes.update((items) => items.map((item) => item.id === demande.id ? { ...item, statut: 'ANNULEE' } : item));
                this.annulationSucces.set(`La demande ${demande.reference} a été annulée.`);
                this.annulationCible.set(null);
                this.annulationEnCours.set(false);
            },
            error: (failure) => {
                this.annulationErreur.set(failure?.error?.message || 'Impossible d’annuler cette demande.');
                this.annulationEnCours.set(false);
            },
        });
    }
    changerPage(newPage) {
        if (newPage >= 1 && newPage <= this.lastPage() && newPage !== this.page()) {
            this.page.set(newPage);
            this.chargerDemandes();
        }
    }
    retourEnHaut() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    getStatutBadgeClass(statut) {
        switch (statut?.toUpperCase()) {
            case 'VALIDEE': return 'badge--success';
            case 'APPROUVEE': return 'badge--success';
            case 'EN_ATTENTE': return 'badge--warning';
            case 'EN_COURS': return 'badge--info';
            case 'BROUILLON': return 'badge--draft';
            case 'TERMINEE': return 'badge--success';
            case 'ANNULEE': return 'badge--danger';
            case 'REFUSEE': return 'badge--danger';
            case 'REVALIDATION_REQUISE': return 'badge--warning';
            default: return 'badge--draft';
        }
    }
    getStatutLabel(statut) {
        if (!statut)
            return 'Inconnu';
        switch (statut.toUpperCase()) {
            case 'VALIDEE': return 'Validée';
            case 'APPROUVEE': return 'Approuvée';
            case 'EN_ATTENTE': return 'En attente';
            case 'EN_COURS': return 'En cours';
            case 'BROUILLON': return 'Brouillon';
            case 'TERMINEE': return 'Terminée';
            case 'ANNULEE': return 'Annulée';
            case 'REFUSEE': return 'Refusée';
            case 'REVALIDATION_REQUISE': return 'Revalidation requise';
            default: return statut;
        }
    }
    static ɵfac = function HistoriqueDemandesPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || HistoriqueDemandesPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: HistoriqueDemandesPage, selectors: [["app-historique-demandes"]], decls: 30, vars: 6, consts: [[1, "page-historique", "aninf-animated-page"], ["aria-hidden", "true", 1, "suivi-fond"], ["src", "/images/aninf-molecule-network.svg", "alt", ""], [1, "historique-header"], [1, "header-titles"], ["type", "button", 1, "btn-retour-style", 3, "click"], [1, "icon-box-blue"], [1, "bi", "bi-arrow-left"], [1, "muted"], ["type", "button", 1, "btn-nouvelle-demande", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-plus-lg"], ["role", "status", 1, "cancel-success"], ["aria-label", "Notifications de validation", "role", "status", 1, "validation-notifications"], [1, "filters-card", 3, "formGroup"], [1, "filter-item", "search-box", "w-100"], [1, "search-input-wrapper"], [1, "bi", "bi-search"], ["type", "search", "formControlName", "search", "placeholder", "Rechercher par r\u00E9f\u00E9rence, motif ou destination..."], ["role", "alert", 1, "state", "state--error"], [1, "table-card"], ["type", "button", "title", "Retour en haut de page", 1, "btn-scroll-top", 3, "click"], [1, "bi", "bi-arrow-up"], [1, "cancel-modal-backdrop"], ["aria-hidden", "true", 1, "bi", "bi-check-circle-fill"], [1, "validation-notification"], ["type", "button", 3, "click"], ["type", "button", 1, "btn", "btn-ghost", 3, "click"], [1, "table-responsive"], [1, "table"], ["scope", "col"], [1, "th-sub"], ["scope", "col", 1, "col-actions"], [1, "table-footer"], [1, "footer-count"], [1, "pagination-controls"], ["type", "button", 1, "page-btn", 3, "click", "disabled"], ["type", "button", 1, "page-btn", "active"], [1, "ref-text"], [1, "motif-text"], [1, "cell-flex"], [1, "datetime-cell"], [1, "badge", 3, "ngClass"], [1, "dot"], [1, "col-actions"], [1, "actions-group"], ["type", "button", "title", "Consulter les d\u00E9tails", 1, "btn-action-detail", 3, "click"], [1, "bi", "bi-eye"], ["type", "button", "title", "Annuler cette demande", 1, "btn-action-cancel"], ["type", "button", "title", "Annuler cette demande", 1, "btn-action-cancel", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-x-circle"], ["colspan", "6", 1, "empty-row"], [1, "cancel-modal-backdrop", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "cancel-title", 1, "cancel-modal", 3, "click"], ["id", "cancel-title"], ["for", "cancel-reason"], ["id", "cancel-reason", "rows", "4", "maxlength", "1000", "required", "", 3, "input", "value"], ["role", "alert", 1, "cancel-error"], [1, "cancel-modal-actions"], ["type", "button", 1, "cancel-secondary", 3, "click", "disabled"], ["type", "button", 1, "cancel-confirm", 3, "click", "disabled"]], template: function HistoriqueDemandesPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "div", 1);
            i0.ɵɵelement(2, "img", 2);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "header", 3)(4, "div", 4)(5, "button", 5);
            i0.ɵɵlistener("click", function HistoriqueDemandesPage_Template_button_click_5_listener() { return ctx.retourEnArriere(); });
            i0.ɵɵelementStart(6, "span", 6);
            i0.ɵɵelement(7, "i", 7);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "span");
            i0.ɵɵtext(9, "Retour");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "div")(11, "h1");
            i0.ɵɵtext(12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "p", 8);
            i0.ɵɵtext(14, "Consultez l'ensemble de vos demandes de transport.");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(15, "button", 9);
            i0.ɵɵlistener("click", function HistoriqueDemandesPage_Template_button_click_15_listener() { return ctx.nouvelleDemande(); });
            i0.ɵɵelement(16, "i", 10);
            i0.ɵɵtext(17, " Nouvelle demande ");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(18, HistoriqueDemandesPage_Conditional_18_Template, 2, 1, "p", 11);
            i0.ɵɵconditionalCreate(19, HistoriqueDemandesPage_Conditional_19_Template, 7, 0, "section", 12);
            i0.ɵɵelementStart(20, "div", 13)(21, "div", 14)(22, "div", 15);
            i0.ɵɵelement(23, "i", 16);
            i0.ɵɵelementStart(24, "input", 17);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()()()();
            i0.ɵɵconditionalCreate(25, HistoriqueDemandesPage_Conditional_25_Template, 5, 1, "div", 18)(26, HistoriqueDemandesPage_Conditional_26_Template, 34, 8, "div", 19);
            i0.ɵɵelementStart(27, "button", 20);
            i0.ɵɵlistener("click", function HistoriqueDemandesPage_Template_button_click_27_listener() { return ctx.retourEnHaut(); });
            i0.ɵɵelement(28, "i", 21);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(29, HistoriqueDemandesPage_Conditional_29_Template, 15, 6, "div", 22);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            let tmp_5_0;
            let tmp_6_0;
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate(ctx.title);
            i0.ɵɵadvance(6);
            i0.ɵɵconditional(ctx.annulationSucces() ? 18 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.suiviMode && ctx.validationNotifications().length > 0 ? 19 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("formGroup", ctx.filterForm);
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_5_0 = ctx.error()) ? 25 : 26, tmp_5_0);
            i0.ɵɵadvance(4);
            i0.ɵɵconditional((tmp_6_0 = ctx.annulationCible()) ? 29 : -1, tmp_6_0);
        } }, dependencies: [CommonModule, i1.NgClass, ReactiveFormsModule, i2.DefaultValueAccessor, i2.NgControlStatus, i2.NgControlStatusGroup, i2.FormGroupDirective, i2.FormControlName, i1.DatePipe], styles: [".page-historique[_ngcontent-%COMP%] {\r\n  position: relative;\r\n  isolation: isolate;\r\n  box-sizing: border-box;\r\n  width: calc(100vw - 260px);\r\n  min-height: 100vh;\r\n  margin: -2rem 0;\r\n  margin-left: calc(130px - 50vw + 50%);\r\n  padding: 2rem 1.5rem;\r\n  overflow: hidden;\r\n  background: #0b1e38;\r\n  font-family: inherit;\r\n\r\n   > .historique-header[_ngcontent-%COMP%], \r\n    > .cancel-success[_ngcontent-%COMP%], \r\n    > .validation-notifications[_ngcontent-%COMP%], \r\n    > .filters-card[_ngcontent-%COMP%], \r\n    > .state--error[_ngcontent-%COMP%], \r\n    > .table-card[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    z-index: 1;\r\n  }\r\n\r\n  .suivi-fond[_ngcontent-%COMP%] {\r\n    position: absolute;\r\n    z-index: 0;\r\n    inset: 0;\r\n    overflow: hidden;\r\n    pointer-events: none;\r\n\r\n    img[_ngcontent-%COMP%] {\r\n      position: absolute;\r\n      inset: -6px;\r\n      width: calc(100% + 12px);\r\n      height: calc(100% + 12px);\r\n      object-fit: cover;\r\n      object-position: center;\r\n      object-fit: cover;\r\n      opacity: 0.78;\r\n    }\r\n\r\n    &[_ngcontent-%COMP%]::after {\r\n      position: absolute;\r\n      inset: 0;\r\n      content: \"\";\r\n      background: linear-gradient(100deg, rgb(7 35 84 / 34%), rgb(13 63 132 / 18%) 52%, rgb(5 30 70 / 32%));\r\n    }\r\n  }\r\n\r\n  .historique-header[_ngcontent-%COMP%] {\r\n    display: flex;\r\n    justify-content: space-between;\r\n    align-items: center;\r\n    margin-bottom: 1.5rem;\r\n\r\n    .btn-nouvelle-demande[_ngcontent-%COMP%] {\r\n      display: inline-flex;\r\n      align-items: center;\r\n      justify-content: center;\r\n      gap: 0.5rem;\r\n      padding: 0.7rem 1rem;\r\n      border: 1px solid #1d4ed8;\r\n      border-radius: 14px;\r\n      background: linear-gradient(110deg, #3478f6, #2453dc);\r\n      color: #fff;\r\n      font: inherit;\r\n      font-weight: 600;\r\n      cursor: pointer;\r\n\r\n      &[_ngcontent-%COMP%]:hover { background: #1e40af; }\r\n    }\r\n\r\n    .header-titles[_ngcontent-%COMP%] {\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 1.25rem;\r\n      flex-wrap: wrap;\r\n\r\n      //[_ngcontent-%COMP%]   Bouton[_ngcontent-%COMP%]   Retour[_ngcontent-%COMP%]   exact[_ngcontent-%COMP%]   reproduit[_ngcontent-%COMP%]   fid\u00E8lement\r\n[_ngcontent-%COMP%]   .btn-retour-style[_ngcontent-%COMP%] {\r\n        background: #ffffff;\r\n        border: 1px solid #cbd5e1;\r\n        color: #1e293b;\r\n        padding: 0.45rem 0.9rem;\r\n        border-radius: 8px;\r\n        font-size: 0.9rem;\r\n        font-weight: 600;\r\n        display: inline-flex;\r\n        align-items: center;\r\n        gap: 0.65rem;\r\n        cursor: pointer;\r\n        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\r\n        transition: all 0.2s ease;\r\n\r\n        .icon-box-blue[_ngcontent-%COMP%] {\r\n          background-color: #3b82f6; // Le carr\u00E9 bleu\r\n          color: white;             // La fl\u00E8che blanche\r\n          width: 24px;\r\n          height: 24px;\r\n          border-radius: 4px;\r\n          display: flex;\r\n          align-items: center;\r\n          justify-content: center;\r\n          font-size: 0.85rem;\r\n        }\r\n\r\n        &[_ngcontent-%COMP%]:hover {\r\n          background-color: #f8fafc;\r\n          border-color: #94a3b8;\r\n        }\r\n      }\r\n\r\n      .icon-box[_ngcontent-%COMP%] {\r\n        font-size: 1.5rem;\r\n        background: #e0f2fe;\r\n        color: #0284c7;\r\n        padding: 0.6rem 0.85rem;\r\n        border-radius: 12px;\r\n        display: flex;\r\n        align-items: center;\r\n        justify-content: center;\r\n      }\r\n\r\n      h1[_ngcontent-%COMP%] {\r\n        font-size: 1.5rem;\r\n        font-weight: 700;\r\n        color: #fff;\r\n        text-shadow: 0 2px 14px rgb(0 0 0 / 25%);\r\n        margin: 0;\r\n      }\r\n\r\n      .muted[_ngcontent-%COMP%] {\r\n        color: rgb(239 246 255 / 88%);\r\n        font-size: 0.875rem;\r\n        margin: 0.15rem 0 0 0;\r\n      }\r\n    }\r\n  }\r\n\r\n  @media (max-width: 700px) {\r\n    .historique-header[_ngcontent-%COMP%] {\r\n      align-items: flex-start;\r\n      flex-direction: column;\r\n\r\n      .btn-nouvelle-demande[_ngcontent-%COMP%] { width: 100%; }\r\n    }\r\n  }\r\n\r\n  //[_ngcontent-%COMP%]   Barre[_ngcontent-%COMP%]   de[_ngcontent-%COMP%]   recherche[_ngcontent-%COMP%]   corrig\u00E9e[_ngcontent-%COMP%]   (sans superposition ic\u00F4ne/texte)\r\n[_ngcontent-%COMP%]   .filters-card[_ngcontent-%COMP%] {\r\n    background: rgb(255 255 255 / 76%);\r\n    -webkit-backdrop-filter: blur(10px) saturate(125%);\r\n    backdrop-filter: blur(10px) saturate(125%);\r\n    padding: 1rem 1.25rem;\r\n    border-radius: 18px;\r\n    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\r\n    border: 1px solid #e2e8f0;\r\n    display: flex;\r\n    margin-bottom: 1.5rem;\r\n\r\n    .search-box[_ngcontent-%COMP%] {\r\n      width: 100%;\r\n\r\n      .search-input-wrapper[_ngcontent-%COMP%] {\r\n        position: relative;\r\n        display: flex;\r\n        align-items: center;\r\n        width: 100%;\r\n\r\n        i[_ngcontent-%COMP%] {\r\n          position: absolute;\r\n          left: 14px;\r\n          color: #94a3b8;\r\n          font-size: 1rem;\r\n          pointer-events: none;\r\n        }\r\n\r\n        input[_ngcontent-%COMP%] {\r\n          width: 100%;\r\n          padding: 0.65rem 0.75rem 0.65rem 2.5rem;\r\n          border: 1px solid #cbd5e1;\r\n          border-radius: 14px;\r\n          background-color: #f8fafc;\r\n          outline: none;\r\n          font-size: 0.875rem;\r\n          &[_ngcontent-%COMP%]:focus { border-color: #2563eb; }\r\n        }\r\n      }\r\n    }\r\n  }\r\n\r\n  .state--error[_ngcontent-%COMP%] {\r\n    background: #ffeeec;\r\n    border: 1px solid #f9d8d6;\r\n    padding: 1rem;\r\n    border-radius: 8px;\r\n    color: #b42318;\r\n    margin-bottom: 1rem;\r\n    display: flex;\r\n    justify-content: space-between;\r\n    align-items: center;\r\n  }\r\n\r\n  .table-card[_ngcontent-%COMP%] {\r\n    background: rgb(255 255 255 / 82%);\r\n    -webkit-backdrop-filter: blur(10px) saturate(125%);\r\n    backdrop-filter: blur(10px) saturate(125%);\r\n    border-radius: 18px;\r\n    border: 1px solid #e2e8f0;\r\n    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\r\n    overflow: hidden;\r\n\r\n    .table-responsive[_ngcontent-%COMP%] {\r\n      overflow-x: auto;\r\n    }\r\n\r\n    .table[_ngcontent-%COMP%] {\r\n      width: 100%;\r\n      border-collapse: collapse;\r\n      text-align: left;\r\n      font-size: 0.875rem;\r\n\r\n      th[_ngcontent-%COMP%] {\r\n        background-color: #f8fafc;\r\n        color: #475569;\r\n        font-weight: 600;\r\n        padding: 0.85rem 1rem;\r\n        border-bottom: 1px solid #e2e8f0;\r\n\r\n        .th-sub[_ngcontent-%COMP%] {\r\n          font-weight: 400;\r\n          font-size: 0.75rem;\r\n          color: #94a3b8;\r\n          display: block;\r\n        }\r\n      }\r\n\r\n      td[_ngcontent-%COMP%] {\r\n        padding: 0.85rem 1rem;\r\n        border-bottom: 1px solid #f1f5f9;\r\n        color: #1e293b;\r\n        vertical-align: middle;\r\n\r\n        .ref-text[_ngcontent-%COMP%] { font-weight: 600; color: #0f172a; }\r\n        .motif-text[_ngcontent-%COMP%] { font-weight: 500; }\r\n        .datetime-cell[_ngcontent-%COMP%] { color: #475569; }\r\n      }\r\n\r\n      .empty-row[_ngcontent-%COMP%] {\r\n        text-align: center;\r\n        padding: 2rem;\r\n        color: #64748b;\r\n      }\r\n    }\r\n  }\r\n\r\n  //[_ngcontent-%COMP%]   Badges[_ngcontent-%COMP%]   de[_ngcontent-%COMP%]   statut\r\n[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.35rem;\r\n    padding: 0.3rem 0.75rem;\r\n    border-radius: 9999px;\r\n    font-size: 0.75rem;\r\n    font-weight: 600;\r\n\r\n    .dot[_ngcontent-%COMP%] {\r\n      width: 6px;\r\n      height: 6px;\r\n      border-radius: 50%;\r\n    }\r\n\r\n    &--success[_ngcontent-%COMP%] {\r\n      background-color: #dcfce7;\r\n      color: #166534;\r\n      .dot[_ngcontent-%COMP%] { background-color: #16a34a; }\r\n    }\r\n\r\n    &--warning[_ngcontent-%COMP%] {\r\n      background-color: #fef3c7;\r\n      color: #92400e;\r\n      .dot[_ngcontent-%COMP%] { background-color: #d97706; }\r\n    }\r\n\r\n    &--info[_ngcontent-%COMP%] {\r\n      background-color: #e0f2fe;\r\n      color: #0369a1;\r\n      .dot[_ngcontent-%COMP%] { background-color: #0284c7; }\r\n    }\r\n\r\n    &--draft[_ngcontent-%COMP%] {\r\n      background-color: #f1f5f9;\r\n      color: #475569;\r\n      .dot[_ngcontent-%COMP%] { background-color: #94a3b8; }\r\n    }\r\n\r\n    &--danger[_ngcontent-%COMP%] {\r\n      background-color: #fee2e2;\r\n      color: #991b1b;\r\n      .dot[_ngcontent-%COMP%] { background-color: #dc2626; }\r\n    }\r\n  }\r\n\r\n  //[_ngcontent-%COMP%]   Actions[_ngcontent-%COMP%]   (Bouton D\u00E9tail uniquement)\r\n[_ngcontent-%COMP%]   .actions-group[_ngcontent-%COMP%] {\r\n    display: flex;\r\n    gap: 0.5rem;\r\n    align-items: center;\r\n\r\n    .btn-action-detail[_ngcontent-%COMP%] {\r\n      background: #ffffff;\r\n      border: 1px solid #93c5fd;\r\n      color: #2563eb;\r\n      padding: 0.3rem 0.75rem;\r\n      border-radius: 6px;\r\n      font-size: 0.8rem;\r\n      font-weight: 500;\r\n      display: inline-flex;\r\n      align-items: center;\r\n      gap: 0.3rem;\r\n      cursor: pointer;\r\n      &[_ngcontent-%COMP%]:hover { background: #eff6ff; }\r\n    }\r\n\r\n    .btn-action-cancel[_ngcontent-%COMP%] {\r\n      display: inline-flex;\r\n      align-items: center;\r\n      gap: .3rem;\r\n      padding: .3rem .65rem;\r\n      border: 1px solid #fecaca;\r\n      border-radius: 6px;\r\n      background: #fff;\r\n      color: #b91c1c;\r\n      font: inherit;\r\n      font-size: .8rem;\r\n      font-weight: 600;\r\n      cursor: pointer;\r\n      &[_ngcontent-%COMP%]:hover { background: #fff1f2; }\r\n    }\r\n  }\r\n\r\n  .table-footer[_ngcontent-%COMP%] {\r\n    display: flex;\r\n    justify-content: space-between;\r\n    align-items: center;\r\n    padding: 1rem 1.25rem;\r\n    background-color: #ffffff;\r\n    border-top: 1px solid #e2e8f0;\r\n    font-size: 0.875rem;\r\n    color: #64748b;\r\n\r\n    .pagination-controls[_ngcontent-%COMP%] {\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 0.5rem;\r\n\r\n      .page-btn[_ngcontent-%COMP%] {\r\n        background: #ffffff;\r\n        border: 1px solid #cbd5e1;\r\n        color: #334155;\r\n        width: 32px;\r\n        height: 32px;\r\n        border-radius: 6px;\r\n        font-size: 0.85rem;\r\n        cursor: pointer;\r\n        display: flex;\r\n        align-items: center;\r\n        justify-content: center;\r\n\r\n        &.active[_ngcontent-%COMP%] {\r\n          background-color: #2563eb;\r\n          border-color: #2563eb;\r\n          color: white;\r\n          font-weight: 600;\r\n        }\r\n\r\n        &[_ngcontent-%COMP%]:disabled {\r\n          opacity: 0.5;\r\n          cursor: not-allowed;\r\n        }\r\n\r\n        &[_ngcontent-%COMP%]:hover:not(:disabled):not(.active) {\r\n          background-color: #f1f5f9;\r\n        }\r\n      }\r\n    }\r\n  }\r\n\r\n  //[_ngcontent-%COMP%]   Bouton[_ngcontent-%COMP%]   retour[_ngcontent-%COMP%]   en[_ngcontent-%COMP%]   haut[_ngcontent-%COMP%]   flottant[_ngcontent-%COMP%]   (en bas \u00E0 droite)\r\n[_ngcontent-%COMP%]   .btn-scroll-top[_ngcontent-%COMP%] {\r\n    position: fixed;\r\n    bottom: 2rem;\r\n    right: 2rem;\r\n    background-color: #2563eb;\r\n    color: white;\r\n    border: none;\r\n    width: 42px;\r\n    height: 42px;\r\n    border-radius: 50%;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    font-size: 1.1rem;\r\n    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);\r\n    cursor: pointer;\r\n    transition: background-color 0.2s;\r\n    z-index: 100;\r\n\r\n    &[_ngcontent-%COMP%]:hover {\r\n      background-color: #1d4ed8;\r\n    }\r\n  }\r\n\r\n  .cancel-success[_ngcontent-%COMP%] {\r\n    margin: 0 0 1rem;\r\n    padding: .8rem 1rem;\r\n    border: 1px solid #bbf7d0;\r\n    border-radius: .75rem;\r\n    background: #ecfdf3;\r\n    color: #166534;\r\n  }\r\n\r\n  .validation-notifications[_ngcontent-%COMP%] {\r\n    margin: 0 0 1rem;\r\n    padding: 1rem 1.1rem;\r\n    border: 1px solid rgb(134 239 172 / 80%);\r\n    border-radius: 1rem;\r\n    background: rgb(240 253 244 / 92%);\r\n    color: #14532d;\r\n    box-shadow: 0 8px 24px rgb(10 35 75 / 10%);\r\n\r\n     > header[_ngcontent-%COMP%] { display: flex; align-items: center; gap: .55rem; margin-bottom: .55rem; }\r\n     > header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { color: #16a34a; }\r\n    h2[_ngcontent-%COMP%] { margin: 0; font-size: 1rem; }\r\n  }\r\n\r\n  .validation-notification[_ngcontent-%COMP%] {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 1rem;\r\n    padding: .7rem 0;\r\n    border-top: 1px solid rgb(22 101 52 / 14%);\r\n\r\n    p[_ngcontent-%COMP%] { margin: .2rem 0 0; color: #356047; }\r\n    button[_ngcontent-%COMP%] { flex: 0 0 auto; padding: .55rem .85rem; border: 0; border-radius: .65rem; background: #16803c; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }\r\n    button[_ngcontent-%COMP%]:hover { background: #11632f; }\r\n  }\r\n\r\n  .cancel-modal-backdrop[_ngcontent-%COMP%] {\r\n    position: fixed;\r\n    z-index: 1200;\r\n    inset: 0;\r\n    display: grid;\r\n    place-items: center;\r\n    padding: 1rem;\r\n    background: rgb(15 23 42 / 55%);\r\n  }\r\n\r\n  .cancel-modal[_ngcontent-%COMP%] {\r\n    width: min(100%, 30rem);\r\n    padding: 1.4rem;\r\n    border-radius: 1rem;\r\n    background: #fff;\r\n    box-shadow: 0 24px 64px rgb(15 23 42 / 24%);\r\n    text-align: left;\r\n\r\n    h2[_ngcontent-%COMP%] { margin: 0 0 .55rem; color: #1e293b; font-size: 1.2rem; }\r\n    p[_ngcontent-%COMP%] { color: #64748b; line-height: 1.5; }\r\n    label[_ngcontent-%COMP%] { display: block; margin: 1rem 0 .35rem; color: #334155; font-weight: 650; }\r\n    textarea[_ngcontent-%COMP%] { width: 100%; resize: vertical; padding: .7rem .8rem; border: 1px solid #cbd5e1; border-radius: .65rem; font: inherit; }\r\n  }\r\n\r\n  .cancel-error[_ngcontent-%COMP%] { margin: .5rem 0 0 !important; color: #b91c1c !important; font-size: .85rem; }\r\n\r\n  .cancel-modal-actions[_ngcontent-%COMP%] {\r\n    display: flex;\r\n    justify-content: flex-end;\r\n    gap: .6rem;\r\n    margin-top: 1.1rem;\r\n\r\n    button[_ngcontent-%COMP%] { min-height: 2.6rem; padding: .5rem .8rem; border-radius: .65rem; font: inherit; font-weight: 650; cursor: pointer; }\r\n    .cancel-secondary[_ngcontent-%COMP%] { border: 1px solid #cbd5e1; background: #fff; color: #334155; }\r\n    .cancel-confirm[_ngcontent-%COMP%] { border: 1px solid #b91c1c; background: #b91c1c; color: #fff; }\r\n    button[_ngcontent-%COMP%]:disabled { cursor: not-allowed; opacity: .55; }\r\n  }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(HistoriqueDemandesPage, [{
        type: Component,
        args: [{ selector: 'app-historique-demandes', standalone: true, imports: [CommonModule, ReactiveFormsModule, DatePipe], changeDetection: ChangeDetectionStrategy.OnPush, template: "<section class=\"page-historique aninf-animated-page\">\r\n  <div class=\"suivi-fond\" aria-hidden=\"true\">\r\n    <img src=\"/images/aninf-molecule-network.svg\" alt=\"\" />\r\n  </div>\r\n  <!-- En-t\u00EAte avec le bouton de retour -->\r\n<header class=\"historique-header\">\r\n  <div class=\"header-titles\">\r\n    <button type=\"button\" class=\"btn-retour-style\" (click)=\"retourEnArriere()\">\r\n      <span class=\"icon-box-blue\"><i class=\"bi bi-arrow-left\"></i></span>\r\n      <span>Retour</span>\r\n    </button>\r\n    <div>\r\n      <h1>{{ title }}</h1>\r\n      <p class=\"muted\">Consultez l'ensemble de vos demandes de transport.</p>\r\n    </div>\r\n  </div>\r\n  <button type=\"button\" class=\"btn-nouvelle-demande\" (click)=\"nouvelleDemande()\">\r\n    <i class=\"bi bi-plus-lg\" aria-hidden=\"true\"></i>\r\n    Nouvelle demande\r\n  </button>\r\n</header>\r\n\r\n  @if (annulationSucces()) { <p class=\"cancel-success\" role=\"status\">{{ annulationSucces() }}</p> }\r\n\r\n  @if (suiviMode && validationNotifications().length > 0) {\r\n    <section class=\"validation-notifications\" aria-label=\"Notifications de validation\" role=\"status\">\r\n      <header><i class=\"bi bi-check-circle-fill\" aria-hidden=\"true\"></i><h2>Demandes valid\u00E9es</h2></header>\r\n      @for (notification of validationNotifications(); track notification.id) {\r\n        <article class=\"validation-notification\">\r\n          <div>\r\n            <strong>{{ notification.reference_demande || 'Demande de transport' }}</strong>\r\n            <p>{{ notification.message || 'Votre demande a \u00E9t\u00E9 valid\u00E9e par la DAG.' }}</p>\r\n          </div>\r\n          <button type=\"button\" (click)=\"ouvrirNotificationValidation(notification)\">Consulter</button>\r\n        </article>\r\n      }\r\n    </section>\r\n  }\r\n\r\n  <!-- Barre de recherche unique -->\r\n  <div class=\"filters-card\" [formGroup]=\"filterForm\">\r\n    <div class=\"filter-item search-box w-100\">\r\n      <div class=\"search-input-wrapper\">\r\n        <i class=\"bi bi-search\"></i>\r\n        <input \r\n          type=\"search\" \r\n          formControlName=\"search\" \r\n          placeholder=\"Rechercher par r\u00E9f\u00E9rence, motif ou destination...\" \r\n        />\r\n      </div>\r\n    </div>\r\n  </div>\r\n\r\n  @if (error(); as message) {\r\n    <div class=\"state state--error\" role=\"alert\">\r\n      <p>{{ message }}</p>\r\n      <button type=\"button\" class=\"btn btn-ghost\" (click)=\"chargerDemandes()\">R\u00E9essayer</button>\r\n    </div>\r\n  } @else {\r\n    <!-- Tableau d'affichage -->\r\n    <div class=\"table-card\" [attr.aria-busy]=\"loading()\">\r\n      <div class=\"table-responsive\">\r\n        <table class=\"table\" [class.is-loading]=\"loading()\">\r\n          <thead>\r\n            <tr>\r\n              <th scope=\"col\">N\u00B0 Demande</th>\r\n              <th scope=\"col\">Objet</th>\r\n              <th scope=\"col\">Destination <span class=\"th-sub\">adresse</span></th>\r\n              <th scope=\"col\">Date de d\u00E9part</th>\r\n              <th scope=\"col\">Statut</th>\r\n              <th scope=\"col\" class=\"col-actions\">Actions</th>\r\n            </tr>\r\n          </thead>\r\n          <tbody>\r\n            @for (d of demandes(); track d.id) {\r\n              <tr>\r\n                <td>\r\n                  <div class=\"ref-text\"><strong>{{ d.reference }}</strong></div>\r\n                </td>\r\n                <td>\r\n                  <div class=\"motif-text\">{{ d.motif }}</div>\r\n                </td>\r\n                <td>\r\n                  <div class=\"cell-flex\">\r\n                    <span>{{ getDestinationLabel(d) }}</span>\r\n                  </div>\r\n                </td>\r\n                <td>\r\n                  <div class=\"datetime-cell\">\r\n                    {{ d.date_depart | date:'dd/MM/yyyy' }}\r\n                  </div>\r\n                </td>\r\n                <td>\r\n                  <span class=\"badge\" [ngClass]=\"getStatutBadgeClass(d.statut)\">\r\n                    <span class=\"dot\"></span> {{ getStatutLabel(d.statut) }}\r\n                  </span>\r\n                </td>\r\n                <td class=\"col-actions\">\r\n                  <div class=\"actions-group\">\r\n                    <button type=\"button\" class=\"btn-action-detail\" (click)=\"voirDetail(d)\" title=\"Consulter les d\u00E9tails\">\r\n                      <i class=\"bi bi-eye\"></i> D\u00E9tail\r\n                    </button>\r\n                    @if (suiviMode && peutAnnuler(d)) {\r\n                      <button type=\"button\" class=\"btn-action-cancel\" (click)=\"demanderAnnulation(d)\" title=\"Annuler cette demande\">\r\n                        <i class=\"bi bi-x-circle\" aria-hidden=\"true\"></i> Annuler\r\n                      </button>\r\n                    }\r\n                  </div>\r\n                </td>\r\n              </tr>\r\n            } @empty {\r\n              @if (!loading()) {\r\n                <tr>\r\n                  <td colspan=\"6\" class=\"empty-row\">Aucune demande trouv\u00E9e.</td>\r\n                </tr>\r\n              }\r\n            }\r\n          </tbody>\r\n        </table>\r\n      </div>\r\n\r\n      <!-- Footer / Pagination -->\r\n      <footer class=\"table-footer\">\r\n        <span class=\"footer-count\">\r\n          @if (total() > 0) {\r\n            {{ total() }} demande(s) au total\r\n          } @else {\r\n            Aucun r\u00E9sultat\r\n          }\r\n        </span>\r\n        <div class=\"pagination-controls\">\r\n          <button type=\"button\" class=\"page-btn\" [disabled]=\"page() <= 1 || loading()\" (click)=\"changerPage(page() - 1)\">\u2039</button>\r\n          <button type=\"button\" class=\"page-btn active\">{{ page() }}</button>\r\n          <button type=\"button\" class=\"page-btn\" [disabled]=\"page() >= lastPage() || loading()\" (click)=\"changerPage(page() + 1)\">\u203A</button>\r\n        </div>\r\n      </footer>\r\n    </div>\r\n  }\r\n\r\n  <!-- Bouton Retour en haut flottant -->\r\n  <button type=\"button\" class=\"btn-scroll-top\" (click)=\"retourEnHaut()\" title=\"Retour en haut de page\">\r\n    <i class=\"bi bi-arrow-up\"></i>\r\n  </button>\r\n\r\n  @if (annulationCible(); as cible) {\r\n    <div class=\"cancel-modal-backdrop\" (click)=\"fermerAnnulation()\">\r\n      <section class=\"cancel-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"cancel-title\" (click)=\"$event.stopPropagation()\">\r\n        <h2 id=\"cancel-title\">Annuler la demande {{ cible.reference }} ?</h2>\r\n        <p>Cette demande passera au statut \u00AB Annul\u00E9e \u00BB. Indiquez le motif pour confirmer.</p>\r\n        <label for=\"cancel-reason\">Motif de l\u2019annulation</label>\r\n        <textarea id=\"cancel-reason\" rows=\"4\" maxlength=\"1000\" [value]=\"motifAnnulation()\" (input)=\"motifAnnulation.set($any($event.target).value)\" required></textarea>\r\n        @if (annulationErreur()) { <p class=\"cancel-error\" role=\"alert\">{{ annulationErreur() }}</p> }\r\n        <div class=\"cancel-modal-actions\">\r\n          <button type=\"button\" class=\"cancel-secondary\" (click)=\"fermerAnnulation()\" [disabled]=\"annulationEnCours()\">Retour</button>\r\n          <button type=\"button\" class=\"cancel-confirm\" (click)=\"confirmerAnnulation()\" [disabled]=\"annulationEnCours() || !motifAnnulation().trim()\">{{ annulationEnCours() ? 'Annulation\u2026' : 'Confirmer l\u2019annulation' }}</button>\r\n        </div>\r\n      </section>\r\n    </div>\r\n  }\r\n</section>\r\n", styles: [".page-historique {\r\n  position: relative;\r\n  isolation: isolate;\r\n  box-sizing: border-box;\r\n  width: calc(100vw - 260px);\r\n  min-height: 100vh;\r\n  margin: -2rem 0;\r\n  margin-left: calc(130px - 50vw + 50%);\r\n  padding: 2rem 1.5rem;\r\n  overflow: hidden;\r\n  background: #0b1e38;\r\n  font-family: inherit;\r\n\r\n  > .historique-header,\r\n  > .cancel-success,\r\n  > .validation-notifications,\r\n  > .filters-card,\r\n  > .state--error,\r\n  > .table-card {\r\n    position: relative;\r\n    z-index: 1;\r\n  }\r\n\r\n  .suivi-fond {\r\n    position: absolute;\r\n    z-index: 0;\r\n    inset: 0;\r\n    overflow: hidden;\r\n    pointer-events: none;\r\n\r\n    img {\r\n      position: absolute;\r\n      inset: -6px;\r\n      width: calc(100% + 12px);\r\n      height: calc(100% + 12px);\r\n      object-fit: cover;\r\n      object-position: center;\r\n      object-fit: cover;\r\n      opacity: 0.78;\r\n    }\r\n\r\n    &::after {\r\n      position: absolute;\r\n      inset: 0;\r\n      content: \"\";\r\n      background: linear-gradient(100deg, rgb(7 35 84 / 34%), rgb(13 63 132 / 18%) 52%, rgb(5 30 70 / 32%));\r\n    }\r\n  }\r\n\r\n  .historique-header {\r\n    display: flex;\r\n    justify-content: space-between;\r\n    align-items: center;\r\n    margin-bottom: 1.5rem;\r\n\r\n    .btn-nouvelle-demande {\r\n      display: inline-flex;\r\n      align-items: center;\r\n      justify-content: center;\r\n      gap: 0.5rem;\r\n      padding: 0.7rem 1rem;\r\n      border: 1px solid #1d4ed8;\r\n      border-radius: 14px;\r\n      background: linear-gradient(110deg, #3478f6, #2453dc);\r\n      color: #fff;\r\n      font: inherit;\r\n      font-weight: 600;\r\n      cursor: pointer;\r\n\r\n      &:hover { background: #1e40af; }\r\n    }\r\n\r\n    .header-titles {\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 1.25rem;\r\n      flex-wrap: wrap;\r\n\r\n      // Bouton Retour exact reproduit fid\u00E8lement\r\n      .btn-retour-style {\r\n        background: #ffffff;\r\n        border: 1px solid #cbd5e1;\r\n        color: #1e293b;\r\n        padding: 0.45rem 0.9rem;\r\n        border-radius: 8px;\r\n        font-size: 0.9rem;\r\n        font-weight: 600;\r\n        display: inline-flex;\r\n        align-items: center;\r\n        gap: 0.65rem;\r\n        cursor: pointer;\r\n        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\r\n        transition: all 0.2s ease;\r\n\r\n        .icon-box-blue {\r\n          background-color: #3b82f6; // Le carr\u00E9 bleu\r\n          color: white;             // La fl\u00E8che blanche\r\n          width: 24px;\r\n          height: 24px;\r\n          border-radius: 4px;\r\n          display: flex;\r\n          align-items: center;\r\n          justify-content: center;\r\n          font-size: 0.85rem;\r\n        }\r\n\r\n        &:hover {\r\n          background-color: #f8fafc;\r\n          border-color: #94a3b8;\r\n        }\r\n      }\r\n\r\n      .icon-box {\r\n        font-size: 1.5rem;\r\n        background: #e0f2fe;\r\n        color: #0284c7;\r\n        padding: 0.6rem 0.85rem;\r\n        border-radius: 12px;\r\n        display: flex;\r\n        align-items: center;\r\n        justify-content: center;\r\n      }\r\n\r\n      h1 {\r\n        font-size: 1.5rem;\r\n        font-weight: 700;\r\n        color: #fff;\r\n        text-shadow: 0 2px 14px rgb(0 0 0 / 25%);\r\n        margin: 0;\r\n      }\r\n\r\n      .muted {\r\n        color: rgb(239 246 255 / 88%);\r\n        font-size: 0.875rem;\r\n        margin: 0.15rem 0 0 0;\r\n      }\r\n    }\r\n  }\r\n\r\n  @media (max-width: 700px) {\r\n    .historique-header {\r\n      align-items: flex-start;\r\n      flex-direction: column;\r\n\r\n      .btn-nouvelle-demande { width: 100%; }\r\n    }\r\n  }\r\n\r\n  // Barre de recherche corrig\u00E9e (sans superposition ic\u00F4ne/texte)\r\n  .filters-card {\r\n    background: rgb(255 255 255 / 76%);\r\n    -webkit-backdrop-filter: blur(10px) saturate(125%);\r\n    backdrop-filter: blur(10px) saturate(125%);\r\n    padding: 1rem 1.25rem;\r\n    border-radius: 18px;\r\n    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\r\n    border: 1px solid #e2e8f0;\r\n    display: flex;\r\n    margin-bottom: 1.5rem;\r\n\r\n    .search-box {\r\n      width: 100%;\r\n\r\n      .search-input-wrapper {\r\n        position: relative;\r\n        display: flex;\r\n        align-items: center;\r\n        width: 100%;\r\n\r\n        i {\r\n          position: absolute;\r\n          left: 14px;\r\n          color: #94a3b8;\r\n          font-size: 1rem;\r\n          pointer-events: none;\r\n        }\r\n\r\n        input {\r\n          width: 100%;\r\n          padding: 0.65rem 0.75rem 0.65rem 2.5rem;\r\n          border: 1px solid #cbd5e1;\r\n          border-radius: 14px;\r\n          background-color: #f8fafc;\r\n          outline: none;\r\n          font-size: 0.875rem;\r\n          &:focus { border-color: #2563eb; }\r\n        }\r\n      }\r\n    }\r\n  }\r\n\r\n  .state--error {\r\n    background: #ffeeec;\r\n    border: 1px solid #f9d8d6;\r\n    padding: 1rem;\r\n    border-radius: 8px;\r\n    color: #b42318;\r\n    margin-bottom: 1rem;\r\n    display: flex;\r\n    justify-content: space-between;\r\n    align-items: center;\r\n  }\r\n\r\n  .table-card {\r\n    background: rgb(255 255 255 / 82%);\r\n    -webkit-backdrop-filter: blur(10px) saturate(125%);\r\n    backdrop-filter: blur(10px) saturate(125%);\r\n    border-radius: 18px;\r\n    border: 1px solid #e2e8f0;\r\n    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\r\n    overflow: hidden;\r\n\r\n    .table-responsive {\r\n      overflow-x: auto;\r\n    }\r\n\r\n    .table {\r\n      width: 100%;\r\n      border-collapse: collapse;\r\n      text-align: left;\r\n      font-size: 0.875rem;\r\n\r\n      th {\r\n        background-color: #f8fafc;\r\n        color: #475569;\r\n        font-weight: 600;\r\n        padding: 0.85rem 1rem;\r\n        border-bottom: 1px solid #e2e8f0;\r\n\r\n        .th-sub {\r\n          font-weight: 400;\r\n          font-size: 0.75rem;\r\n          color: #94a3b8;\r\n          display: block;\r\n        }\r\n      }\r\n\r\n      td {\r\n        padding: 0.85rem 1rem;\r\n        border-bottom: 1px solid #f1f5f9;\r\n        color: #1e293b;\r\n        vertical-align: middle;\r\n\r\n        .ref-text { font-weight: 600; color: #0f172a; }\r\n        .motif-text { font-weight: 500; }\r\n        .datetime-cell { color: #475569; }\r\n      }\r\n\r\n      .empty-row {\r\n        text-align: center;\r\n        padding: 2rem;\r\n        color: #64748b;\r\n      }\r\n    }\r\n  }\r\n\r\n  // Badges de statut\r\n  .badge {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.35rem;\r\n    padding: 0.3rem 0.75rem;\r\n    border-radius: 9999px;\r\n    font-size: 0.75rem;\r\n    font-weight: 600;\r\n\r\n    .dot {\r\n      width: 6px;\r\n      height: 6px;\r\n      border-radius: 50%;\r\n    }\r\n\r\n    &--success {\r\n      background-color: #dcfce7;\r\n      color: #166534;\r\n      .dot { background-color: #16a34a; }\r\n    }\r\n\r\n    &--warning {\r\n      background-color: #fef3c7;\r\n      color: #92400e;\r\n      .dot { background-color: #d97706; }\r\n    }\r\n\r\n    &--info {\r\n      background-color: #e0f2fe;\r\n      color: #0369a1;\r\n      .dot { background-color: #0284c7; }\r\n    }\r\n\r\n    &--draft {\r\n      background-color: #f1f5f9;\r\n      color: #475569;\r\n      .dot { background-color: #94a3b8; }\r\n    }\r\n\r\n    &--danger {\r\n      background-color: #fee2e2;\r\n      color: #991b1b;\r\n      .dot { background-color: #dc2626; }\r\n    }\r\n  }\r\n\r\n  // Actions (Bouton D\u00E9tail uniquement)\r\n  .actions-group {\r\n    display: flex;\r\n    gap: 0.5rem;\r\n    align-items: center;\r\n\r\n    .btn-action-detail {\r\n      background: #ffffff;\r\n      border: 1px solid #93c5fd;\r\n      color: #2563eb;\r\n      padding: 0.3rem 0.75rem;\r\n      border-radius: 6px;\r\n      font-size: 0.8rem;\r\n      font-weight: 500;\r\n      display: inline-flex;\r\n      align-items: center;\r\n      gap: 0.3rem;\r\n      cursor: pointer;\r\n      &:hover { background: #eff6ff; }\r\n    }\r\n\r\n    .btn-action-cancel {\r\n      display: inline-flex;\r\n      align-items: center;\r\n      gap: .3rem;\r\n      padding: .3rem .65rem;\r\n      border: 1px solid #fecaca;\r\n      border-radius: 6px;\r\n      background: #fff;\r\n      color: #b91c1c;\r\n      font: inherit;\r\n      font-size: .8rem;\r\n      font-weight: 600;\r\n      cursor: pointer;\r\n      &:hover { background: #fff1f2; }\r\n    }\r\n  }\r\n\r\n  .table-footer {\r\n    display: flex;\r\n    justify-content: space-between;\r\n    align-items: center;\r\n    padding: 1rem 1.25rem;\r\n    background-color: #ffffff;\r\n    border-top: 1px solid #e2e8f0;\r\n    font-size: 0.875rem;\r\n    color: #64748b;\r\n\r\n    .pagination-controls {\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 0.5rem;\r\n\r\n      .page-btn {\r\n        background: #ffffff;\r\n        border: 1px solid #cbd5e1;\r\n        color: #334155;\r\n        width: 32px;\r\n        height: 32px;\r\n        border-radius: 6px;\r\n        font-size: 0.85rem;\r\n        cursor: pointer;\r\n        display: flex;\r\n        align-items: center;\r\n        justify-content: center;\r\n\r\n        &.active {\r\n          background-color: #2563eb;\r\n          border-color: #2563eb;\r\n          color: white;\r\n          font-weight: 600;\r\n        }\r\n\r\n        &:disabled {\r\n          opacity: 0.5;\r\n          cursor: not-allowed;\r\n        }\r\n\r\n        &:hover:not(:disabled):not(.active) {\r\n          background-color: #f1f5f9;\r\n        }\r\n      }\r\n    }\r\n  }\r\n\r\n  // Bouton retour en haut flottant (en bas \u00E0 droite)\r\n  .btn-scroll-top {\r\n    position: fixed;\r\n    bottom: 2rem;\r\n    right: 2rem;\r\n    background-color: #2563eb;\r\n    color: white;\r\n    border: none;\r\n    width: 42px;\r\n    height: 42px;\r\n    border-radius: 50%;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    font-size: 1.1rem;\r\n    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);\r\n    cursor: pointer;\r\n    transition: background-color 0.2s;\r\n    z-index: 100;\r\n\r\n    &:hover {\r\n      background-color: #1d4ed8;\r\n    }\r\n  }\r\n\r\n  .cancel-success {\r\n    margin: 0 0 1rem;\r\n    padding: .8rem 1rem;\r\n    border: 1px solid #bbf7d0;\r\n    border-radius: .75rem;\r\n    background: #ecfdf3;\r\n    color: #166534;\r\n  }\r\n\r\n  .validation-notifications {\r\n    margin: 0 0 1rem;\r\n    padding: 1rem 1.1rem;\r\n    border: 1px solid rgb(134 239 172 / 80%);\r\n    border-radius: 1rem;\r\n    background: rgb(240 253 244 / 92%);\r\n    color: #14532d;\r\n    box-shadow: 0 8px 24px rgb(10 35 75 / 10%);\r\n\r\n    > header { display: flex; align-items: center; gap: .55rem; margin-bottom: .55rem; }\r\n    > header i { color: #16a34a; }\r\n    h2 { margin: 0; font-size: 1rem; }\r\n  }\r\n\r\n  .validation-notification {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 1rem;\r\n    padding: .7rem 0;\r\n    border-top: 1px solid rgb(22 101 52 / 14%);\r\n\r\n    p { margin: .2rem 0 0; color: #356047; }\r\n    button { flex: 0 0 auto; padding: .55rem .85rem; border: 0; border-radius: .65rem; background: #16803c; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }\r\n    button:hover { background: #11632f; }\r\n  }\r\n\r\n  .cancel-modal-backdrop {\r\n    position: fixed;\r\n    z-index: 1200;\r\n    inset: 0;\r\n    display: grid;\r\n    place-items: center;\r\n    padding: 1rem;\r\n    background: rgb(15 23 42 / 55%);\r\n  }\r\n\r\n  .cancel-modal {\r\n    width: min(100%, 30rem);\r\n    padding: 1.4rem;\r\n    border-radius: 1rem;\r\n    background: #fff;\r\n    box-shadow: 0 24px 64px rgb(15 23 42 / 24%);\r\n    text-align: left;\r\n\r\n    h2 { margin: 0 0 .55rem; color: #1e293b; font-size: 1.2rem; }\r\n    p { color: #64748b; line-height: 1.5; }\r\n    label { display: block; margin: 1rem 0 .35rem; color: #334155; font-weight: 650; }\r\n    textarea { width: 100%; resize: vertical; padding: .7rem .8rem; border: 1px solid #cbd5e1; border-radius: .65rem; font: inherit; }\r\n  }\r\n\r\n  .cancel-error { margin: .5rem 0 0 !important; color: #b91c1c !important; font-size: .85rem; }\r\n\r\n  .cancel-modal-actions {\r\n    display: flex;\r\n    justify-content: flex-end;\r\n    gap: .6rem;\r\n    margin-top: 1.1rem;\r\n\r\n    button { min-height: 2.6rem; padding: .5rem .8rem; border-radius: .65rem; font: inherit; font-weight: 650; cursor: pointer; }\r\n    .cancel-secondary { border: 1px solid #cbd5e1; background: #fff; color: #334155; }\r\n    .cancel-confirm { border: 1px solid #b91c1c; background: #b91c1c; color: #fff; }\r\n    button:disabled { cursor: not-allowed; opacity: .55; }\r\n  }\r\n}\r\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(HistoriqueDemandesPage, { className: "HistoriqueDemandesPage", filePath: "src/app/features/demandes/views/historique-demandes/historique-demandes.page.ts", lineNumber: 51 }); })();
