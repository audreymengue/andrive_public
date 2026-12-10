import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, Validators, } from '@angular/forms';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "../../services/demande.service";
import * as i3 from "@angular/router";
import * as i4 from "@angular/common";
const _forTrack0 = ($index, $item) => $item.id;
function DemandeSortiePage_div_81_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 80);
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "button", 81);
    i0.ɵɵlistener("click", function DemandeSortiePage_div_81_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.nouvelleDemande()); });
    i0.ɵɵelementStart(3, "span", 82);
    i0.ɵɵtext(4, "\uFF0B");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(5, " Nouvelle demande ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 74);
    i0.ɵɵlistener("click", function DemandeSortiePage_div_81_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.ouvrirHistorique()); });
    i0.ɵɵtext(7, " Historique de mes demandes ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.messageSucces, " ");
} }
function DemandeSortiePage_div_82_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 83);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.messageErreur, " ");
} }
function DemandeSortiePage_section_83_div_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 90)(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const employe_r4 = ctx.$implicit;
    const i_r5 = ctx.index;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Personne ", i_r5 + 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate3("", employe_r4.get("prenom")?.value, " ", employe_r4.get("nom")?.value, " \u00B7 ", employe_r4.get("fonction")?.value);
} }
function DemandeSortiePage_section_83_div_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 90)(1, "span");
    i0.ɵɵtext(2, "Unit\u00E9 de rattachement");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.libelleRattachement(ctx_r1.form.get("rattachement_direction_id")?.value));
} }
function DemandeSortiePage_section_83_div_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 90)(1, "span");
    i0.ɵɵtext(2, "Service");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.libelleService(ctx_r1.form.get("service_id")?.value));
} }
function DemandeSortiePage_section_83_li_60_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li")(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const dest_r6 = ctx.$implicit;
    const i_r7 = ctx.index;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("\u00C9tape ", i_r7 + 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.libelleDestinationSaisie(dest_r6));
} }
function DemandeSortiePage_section_83_p_64_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 101);
    i0.ɵɵtext(1, " Aucun objet d\u00E9clar\u00E9 pour cette sortie. ");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_section_83_div_65_tr_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "td");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "td");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const obj_r8 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(obj_r8.get("designation")?.value);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(obj_r8.get("quantite")?.value);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(obj_r8.get("description")?.value || "\u2014");
} }
function DemandeSortiePage_section_83_div_65_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 102)(1, "table", 103)(2, "thead")(3, "tr")(4, "th");
    i0.ɵɵtext(5, "D\u00E9signation");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "th");
    i0.ɵɵtext(7, "Quantit\u00E9");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "th");
    i0.ɵɵtext(9, "Description");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(10, "tbody");
    i0.ɵɵtemplate(11, DemandeSortiePage_section_83_div_65_tr_11_Template, 7, 3, "tr", 94);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(11);
    i0.ɵɵproperty("ngForOf", ctx_r1.objets.controls);
} }
function DemandeSortiePage_section_83_div_66_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 87)(1, "h2");
    i0.ɵɵtext(2, "Commentaire");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.form.get("commentaire")?.value);
} }
function DemandeSortiePage_section_83_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 84)(1, "header", 85)(2, "div")(3, "h1");
    i0.ɵɵtext(4, "R\u00E9capitulatif de votre demande");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "V\u00E9rifiez les informations avant de valider votre demande.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "span", 86);
    i0.ɵɵtext(8, "\u00C0 valider");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 87)(10, "h2");
    i0.ɵɵtext(11, "Personnes concern\u00E9es");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 88);
    i0.ɵɵtemplate(13, DemandeSortiePage_section_83_div_13_Template, 5, 4, "div", 89);
    i0.ɵɵelementStart(14, "div", 90)(15, "span");
    i0.ɵɵtext(16, "Direction");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "strong");
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(19, DemandeSortiePage_section_83_div_19_Template, 5, 1, "div", 91)(20, DemandeSortiePage_section_83_div_20_Template, 5, 1, "div", 91);
    i0.ɵɵelementStart(21, "div", 90)(22, "span");
    i0.ɵɵtext(23, "Type de sortie");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "strong");
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(26, "div", 92)(27, "span");
    i0.ɵɵtext(28, "Motif de la sortie");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "strong");
    i0.ɵɵtext(30);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(31, "div", 87)(32, "h2");
    i0.ɵɵtext(33, "D\u00E9part et retour");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "div", 88)(35, "div", 90)(36, "span");
    i0.ɵɵtext(37, "Date de d\u00E9part");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(38, "strong");
    i0.ɵɵtext(39);
    i0.ɵɵpipe(40, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(41, "div", 90)(42, "span");
    i0.ɵɵtext(43, "Heure de d\u00E9part");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "strong");
    i0.ɵɵtext(45);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(46, "div", 90)(47, "span");
    i0.ɵɵtext(48, "Heure de retour");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "strong");
    i0.ɵɵtext(50);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(51, "div", 90)(52, "span");
    i0.ɵɵtext(53, "Adresse de d\u00E9part");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(54, "strong");
    i0.ɵɵtext(55);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(56, "div", 87)(57, "h2");
    i0.ɵɵtext(58, "Itin\u00E9raire");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(59, "ol", 93);
    i0.ɵɵtemplate(60, DemandeSortiePage_section_83_li_60_Template, 5, 2, "li", 94);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(61, "div", 87)(62, "h2");
    i0.ɵɵtext(63, "Objets transport\u00E9s");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(64, DemandeSortiePage_section_83_p_64_Template, 2, 0, "p", 95)(65, DemandeSortiePage_section_83_div_65_Template, 12, 1, "div", 96);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(66, DemandeSortiePage_section_83_div_66_Template, 5, 1, "div", 97);
    i0.ɵɵelementStart(67, "footer", 98)(68, "button", 99);
    i0.ɵɵlistener("click", function DemandeSortiePage_section_83_Template_button_click_68_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.modifierDemande()); });
    i0.ɵɵtext(69, "Modifier");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(70, "button", 100);
    i0.ɵɵlistener("click", function DemandeSortiePage_section_83_Template_button_click_70_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.validerDemande()); });
    i0.ɵɵtext(71);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(13);
    i0.ɵɵproperty("ngForOf", ctx_r1.employes.controls);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.libelleDirection(ctx_r1.form.get("direction_id")?.value));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.directionAvecRattachements());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r1.directionAvecRattachements());
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.libelleTypeSortie(ctx_r1.form.get("type_sortie_id")?.value));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.form.get("motif")?.value);
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(40, 16, ctx_r1.form.get("date_depart")?.value, "dd/MM/yyyy"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.form.get("heure_depart")?.value);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.form.get("heure_retour")?.value || "Non pr\u00E9cis\u00E9e");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.libelleAdresseSaisie(ctx_r1.form.get("adresse_depart_id")?.value, ctx_r1.form.get("adresse_depart")?.value));
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngForOf", ctx_r1.destinations.controls);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", ctx_r1.objets.length === 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.objets.length > 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.form.get("commentaire")?.value);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("disabled", ctx_r1.envoiEnCours);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.envoiEnCours ? "Envoi en cours..." : "Envoyer la demande", " ");
} }
function DemandeSortiePage_form_84_div_12_p_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 153);
    i0.ɵɵtext(1, "Chargement des directions\u2026");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_div_12_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 154);
    i0.ɵɵlistener("mousedown", function DemandeSortiePage_form_84_div_12_button_2_Template_button_mousedown_0_listener($event) { return $event.preventDefault(); })("click", function DemandeSortiePage_form_84_div_12_button_2_Template_button_click_0_listener() { const d_r12 = i0.ɵɵrestoreView(_r11).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.choisirDirection(d_r12)); });
    i0.ɵɵelementStart(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const d_r12 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵclassProp("direction-picker__option--selected", d_r12.id === ctx_r1.form.get("direction_id")?.value)("direction-picker__option--active", ctx_r1.directionsFiltrees[ctx_r1.directionActiveIndex]?.id === d_r12.id);
    i0.ɵɵproperty("id", "direction-option-" + d_r12.id);
    i0.ɵɵattribute("aria-selected", d_r12.id === ctx_r1.form.get("direction_id")?.value);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(d_r12.libelle);
} }
function DemandeSortiePage_form_84_div_12_p_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 153);
    i0.ɵɵtext(1, " Aucune direction ne correspond \u00E0 cette recherche. ");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_div_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 150);
    i0.ɵɵtemplate(1, DemandeSortiePage_form_84_div_12_p_1_Template, 2, 0, "p", 151)(2, DemandeSortiePage_form_84_div_12_button_2_Template, 3, 7, "button", 152)(3, DemandeSortiePage_form_84_div_12_p_3_Template, 2, 0, "p", 151);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.chargementDirections);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.directionsFiltrees);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r1.chargementDirections && ctx_r1.directionsFiltrees.length === 0);
} }
function DemandeSortiePage_form_84_small_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, "Choisissez une direction.");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_option_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 117);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const t_r13 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", t_r13.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(t_r13.label);
} }
function DemandeSortiePage_form_84_small_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, "Choisissez un type de sortie.");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_Conditional_22_Template(rf, ctx) { }
function DemandeSortiePage_form_84_Conditional_23_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 160);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", ctx_r1.optionsRessource.length, " ", ctx_r1.directionAvecRattachements() ? "unit\u00E9(s)" : "service(s)");
} }
function DemandeSortiePage_form_84_Conditional_23_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 161);
    i0.ɵɵtext(1, "Chargement des services\u2026");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_Conditional_23_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 162);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.erreurChargementServices);
} }
function DemandeSortiePage_form_84_Conditional_23_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 161);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.directionAvecRattachements() ? "Aucune unit\u00E9 de rattachement disponible pour cette direction." : "Aucun service actif pour cette direction. Vous pouvez continuer sans service.");
} }
function DemandeSortiePage_form_84_Conditional_23_Conditional_9_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label", 165);
    i0.ɵɵelement(1, "span", 166);
    i0.ɵɵelementStart(2, "input", 167);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span", 168)(4, "span", 169);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ressource_r14 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵclassProp("service-choice-btn--active", ctx_r1.ressourceSelectionnee(ressource_r14.id));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("formControlName", ctx_r1.directionAvecRattachements() ? "rattachement_direction_id" : "service_id")("value", ressource_r14.id);
    i0.ɵɵattribute("aria-label", ressource_r14.libelle);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ressource_r14.libelle);
} }
function DemandeSortiePage_form_84_Conditional_23_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 163);
    i0.ɵɵrepeaterCreate(1, DemandeSortiePage_form_84_Conditional_23_Conditional_9_For_2_Template, 6, 6, "label", 164, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵattribute("aria-required", ctx_r1.optionsRessource.length > 0 ? "true" : null);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.optionsRessource);
} }
function DemandeSortiePage_form_84_Conditional_23_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.directionAvecRattachements() ? "Choisissez une unit\u00E9 de rattachement." : "Choisissez un service de cette direction.");
} }
function DemandeSortiePage_form_84_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 156)(1, "span", 157)(2, "span", 158);
    i0.ɵɵelement(3, "i", 159);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(5, DemandeSortiePage_form_84_Conditional_23_Conditional_5_Template, 2, 2, "span", 160);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(6, DemandeSortiePage_form_84_Conditional_23_Conditional_6_Template, 2, 0, "p", 161);
    i0.ɵɵconditionalCreate(7, DemandeSortiePage_form_84_Conditional_23_Conditional_7_Template, 2, 1, "p", 162);
    i0.ɵɵconditionalCreate(8, DemandeSortiePage_form_84_Conditional_23_Conditional_8_Template, 2, 1, "p", 161);
    i0.ɵɵconditionalCreate(9, DemandeSortiePage_form_84_Conditional_23_Conditional_9_Template, 3, 1, "div", 163);
    i0.ɵɵconditionalCreate(10, DemandeSortiePage_form_84_Conditional_23_Conditional_10_Template, 2, 1, "small", 155);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("champ--erreur", ctx_r1.invalide(ctx_r1.directionAvecRattachements() ? "rattachement_direction_id" : "service_id"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate2(" ", ctx_r1.directionAvecRattachements() ? "Unit\u00E9s de rattachement" : "Services", " de ", ctx_r1.libelleDirectionBrut(ctx_r1.form.get("direction_id")?.value));
    i0.ɵɵadvance();
    i0.ɵɵconditional((!ctx_r1.chargementServices || ctx_r1.directionAvecRattachements()) && ctx_r1.optionsRessource.length > 0 ? 5 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.chargementServices && !ctx_r1.directionAvecRattachements() ? 6 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.erreurChargementServices && !ctx_r1.directionAvecRattachements() ? 7 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional((!ctx_r1.chargementServices || ctx_r1.directionAvecRattachements()) && !ctx_r1.erreurChargementServices && ctx_r1.optionsRessource.length === 0 ? 8 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional((!ctx_r1.chargementServices || ctx_r1.directionAvecRattachements()) && !ctx_r1.erreurChargementServices && ctx_r1.optionsRessource.length > 0 ? 9 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.invalide(ctx_r1.directionAvecRattachements() ? "rattachement_direction_id" : "service_id") ? 10 : -1);
} }
function DemandeSortiePage_form_84_small_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, "Le motif est obligatoire.");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_div_32_small_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, "Le nom est obligatoire.");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_div_32_small_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, "Le pr\u00E9nom est obligatoire.");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_div_32_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 170)(1, "div", 171)(2, "div", 108)(3, "label", 172);
    i0.ɵɵtext(4, "Nom");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "input", 173);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(6, DemandeSortiePage_form_84_div_32_small_6_Template, 2, 0, "small", 114);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 108)(8, "label", 172);
    i0.ɵɵtext(9, "Pr\u00E9nom");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "input", 174);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(11, DemandeSortiePage_form_84_div_32_small_11_Template, 2, 0, "small", 114);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 108)(13, "label", 172);
    i0.ɵɵtext(14, "Fonction");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "input", 175);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(16, "button", 176);
    i0.ɵɵlistener("click", function DemandeSortiePage_form_84_div_32_Template_button_click_16_listener() { const i_r16 = i0.ɵɵrestoreView(_r15).index; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.supprimerEmploye(i_r16)); });
    i0.ɵɵtext(17, "Retirer cette personne");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const personne_r17 = ctx.$implicit;
    const i_r16 = ctx.index;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroupName", i_r16);
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("champ--erreur", ctx_r1.invalideItem(personne_r17, "nom"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("for", "employe-nom-" + i_r16);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("id", "employe-nom-" + i_r16);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalideItem(personne_r17, "nom"));
    i0.ɵɵadvance();
    i0.ɵɵclassProp("champ--erreur", ctx_r1.invalideItem(personne_r17, "prenom"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("for", "employe-prenom-" + i_r16);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("id", "employe-prenom-" + i_r16);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalideItem(personne_r17, "prenom"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("for", "employe-fonction-" + i_r16);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("id", "employe-fonction-" + i_r16);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.employes.length === 1);
} }
function DemandeSortiePage_form_84_small_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, "Saisissez l'adresse de d\u00E9part.");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_small_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, " Choisissez une adresse de d\u00E9part dans les suggestions. ");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_small_52_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, " La date est obligatoire. ");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_small_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, " La date ne peut pas \u00EAtre pass\u00E9e. ");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_small_58_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, "L'heure est obligatoire.");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_div_62_small_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, " Saisissez une destination. ");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_div_62_Template(rf, ctx) { if (rf & 1) {
    const _r18 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 177)(1, "span", 178);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 179)(4, "label", 172);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "input", 180);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("input", function DemandeSortiePage_form_84_div_62_Template_input_input_6_listener($event) { const dest_r19 = i0.ɵɵrestoreView(_r18).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.saisirDestination($event, dest_r19)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "input", 181);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(8, DemandeSortiePage_form_84_div_62_small_8_Template, 2, 0, "small", 114);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "div", 182)(10, "button", 183);
    i0.ɵɵlistener("click", function DemandeSortiePage_form_84_div_62_Template_button_click_10_listener() { const i_r20 = i0.ɵɵrestoreView(_r18).index; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.deplacerDestination(i_r20, -1)); });
    i0.ɵɵtext(11, "\u2191");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "button", 184);
    i0.ɵɵlistener("click", function DemandeSortiePage_form_84_div_62_Template_button_click_12_listener() { const i_r20 = i0.ɵɵrestoreView(_r18).index; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.deplacerDestination(i_r20, 1)); });
    i0.ɵɵtext(13, "\u2193");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 185);
    i0.ɵɵlistener("click", function DemandeSortiePage_form_84_div_62_Template_button_click_14_listener() { const i_r20 = i0.ɵɵrestoreView(_r18).index; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.supprimerDestination(i_r20)); });
    i0.ɵɵtext(15, "\u2715");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const dest_r19 = ctx.$implicit;
    const i_r20 = ctx.index;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroupName", i_r20);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i_r20 + 1);
    i0.ɵɵadvance();
    i0.ɵɵclassProp("champ--erreur", ctx_r1.invalideItem(dest_r19, "adresse"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("for", "destination-" + i_r20);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Destination ", i_r20 + 1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("id", "destination-" + i_r20);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalideItem(dest_r19, "adresse"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", i_r20 === 0);
    i0.ɵɵattribute("aria-label", "Monter la destination " + (i_r20 + 1));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", i_r20 === ctx_r1.destinations.length - 1);
    i0.ɵɵattribute("aria-label", "Descendre la destination " + (i_r20 + 1));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.destinations.length === 1);
    i0.ɵɵattribute("aria-label", "Supprimer la destination " + (i_r20 + 1));
} }
function DemandeSortiePage_form_84_small_69_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, " L'heure de retour doit \u00EAtre apr\u00E8s le d\u00E9part. ");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_option_71_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "option", 186);
} if (rf & 2) {
    const adresse_r21 = ctx.$implicit;
    i0.ɵɵproperty("value", adresse_r21.libelle);
} }
function DemandeSortiePage_form_84_span_75_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 187);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.objets.length);
} }
function DemandeSortiePage_form_84_p_76_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 188);
    i0.ɵɵtext(1, "Aucun objet ajout\u00E9.");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_div_78_small_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, " La d\u00E9signation est obligatoire. ");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_div_78_small_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, " La d\u00E9signation ne peut pas d\u00E9passer 255 caract\u00E8res. ");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_div_78_small_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 155);
    i0.ɵɵtext(1, " La quantit\u00E9 doit \u00EAtre un entier sup\u00E9rieur ou \u00E9gal \u00E0 1. ");
    i0.ɵɵelementEnd();
} }
function DemandeSortiePage_form_84_div_78_Template(rf, ctx) { if (rf & 1) {
    const _r22 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 170)(1, "div", 189)(2, "div", 108)(3, "label", 172);
    i0.ɵɵtext(4, "D\u00E9signation");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "input", 190);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(6, DemandeSortiePage_form_84_div_78_small_6_Template, 2, 0, "small", 114)(7, DemandeSortiePage_form_84_div_78_small_7_Template, 2, 0, "small", 114);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 108)(9, "label", 172);
    i0.ɵɵtext(10, "Quantit\u00E9");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "input", 191);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(12, DemandeSortiePage_form_84_div_78_small_12_Template, 2, 0, "small", 114);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "div", 108)(14, "label", 172);
    i0.ɵɵtext(15, "Description");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "input", 192);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "button", 193);
    i0.ɵɵlistener("click", function DemandeSortiePage_form_84_div_78_Template_button_click_17_listener() { const i_r23 = i0.ɵɵrestoreView(_r22).index; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.supprimerObjet(i_r23)); });
    i0.ɵɵtext(18, " Supprimer cet objet ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const obj_r24 = ctx.$implicit;
    const i_r23 = ctx.index;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroupName", i_r23);
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("champ--erreur", ctx_r1.invalideItem(obj_r24, "designation"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("for", "obj-designation-" + i_r23);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("id", "obj-designation-" + i_r23);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalideItem(obj_r24, "designation") && obj_r24.get("designation")?.hasError("required"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalideItem(obj_r24, "designation") && obj_r24.get("designation")?.hasError("maxlength"));
    i0.ɵɵadvance();
    i0.ɵɵclassProp("champ--erreur", ctx_r1.invalideItem(obj_r24, "quantite"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("for", "obj-quantite-" + i_r23);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("id", "obj-quantite-" + i_r23);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalideItem(obj_r24, "quantite"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("for", "obj-description-" + i_r23);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("id", "obj-description-" + i_r23);
    i0.ɵɵcontrol();
} }
function DemandeSortiePage_form_84_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 104);
    i0.ɵɵlistener("ngSubmit", function DemandeSortiePage_form_84_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.afficherFiche()); });
    i0.ɵɵelementStart(1, "section", 105)(2, "h2", 106);
    i0.ɵɵtext(3, "Direction et personnes concern\u00E9es");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 107)(5, "div", 108)(6, "label", 109);
    i0.ɵɵtext(7, "Direction");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 110)(9, "input", 111);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "input", 112, 0);
    i0.ɵɵlistener("focus", function DemandeSortiePage_form_84_Template_input_focus_10_listener() { i0.ɵɵrestoreView(_r9); const directionInput_r10 = i0.ɵɵreference(11); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.ouvrirListeDirections(directionInput_r10)); })("input", function DemandeSortiePage_form_84_Template_input_input_10_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.rechercherDirection($event)); })("keydown", function DemandeSortiePage_form_84_Template_input_keydown_10_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.gererClavierDirections($event)); })("blur", function DemandeSortiePage_form_84_Template_input_blur_10_listener() { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.fermerListeDirections()); });
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(12, DemandeSortiePage_form_84_div_12_Template, 4, 3, "div", 113);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(13, DemandeSortiePage_form_84_small_13_Template, 2, 0, "small", 114);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "div", 108)(15, "label", 115);
    i0.ɵɵtext(16, "Type de sortie");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "select", 116);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(18, "option", 117);
    i0.ɵɵtext(19, "S\u00E9lectionner un type");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(20, DemandeSortiePage_form_84_option_20_Template, 2, 2, "option", 118);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(21, DemandeSortiePage_form_84_small_21_Template, 2, 0, "small", 114);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(22, DemandeSortiePage_form_84_Conditional_22_Template, 0, 0);
    i0.ɵɵconditionalCreate(23, DemandeSortiePage_form_84_Conditional_23_Template, 11, 10, "div", 119);
    i0.ɵɵelementStart(24, "div", 108)(25, "label", 120);
    i0.ɵɵtext(26, "Motif de la sortie");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "input", 121);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(28, DemandeSortiePage_form_84_small_28_Template, 2, 0, "small", 114);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "div", 122)(30, "h3", 123);
    i0.ɵɵtext(31, "Personnes transport\u00E9es");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(32, DemandeSortiePage_form_84_div_32_Template, 18, 14, "div", 124);
    i0.ɵɵelementStart(33, "button", 125);
    i0.ɵɵlistener("click", function DemandeSortiePage_form_84_Template_button_click_33_listener() { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.ajouterEmploye()); });
    i0.ɵɵtext(34, "+ Ajouter une personne");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(35, "section", 105)(36, "h2", 106);
    i0.ɵɵtext(37, "D\u00E9part, destinations et retour");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(38, "h3", 123);
    i0.ɵɵtext(39, "D\u00E9part");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "div", 126)(41, "div", 108)(42, "label", 127);
    i0.ɵɵtext(43, "Adresse de d\u00E9part");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "input", 128);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("input", function DemandeSortiePage_form_84_Template_input_input_44_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.saisirAdresseDepart($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(45, "input", 129);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(46, DemandeSortiePage_form_84_small_46_Template, 2, 0, "small", 114)(47, DemandeSortiePage_form_84_small_47_Template, 2, 0, "small", 114);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(48, "div", 108)(49, "label", 130);
    i0.ɵɵtext(50, "Date de d\u00E9part");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(51, "input", 131);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(52, DemandeSortiePage_form_84_small_52_Template, 2, 0, "small", 114)(53, DemandeSortiePage_form_84_small_53_Template, 2, 0, "small", 114);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(54, "div", 108)(55, "label", 132);
    i0.ɵɵtext(56, "Heure de d\u00E9part");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(57, "input", 133);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(58, DemandeSortiePage_form_84_small_58_Template, 2, 0, "small", 114);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(59, "div", 134)(60, "div", 135)(61, "div", 136);
    i0.ɵɵtemplate(62, DemandeSortiePage_form_84_div_62_Template, 16, 14, "div", 137);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(63, "button", 125);
    i0.ɵɵlistener("click", function DemandeSortiePage_form_84_Template_button_click_63_listener() { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.ajouterDestination()); });
    i0.ɵɵtext(64, " + Ajouter une destination ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(65, "div", 138)(66, "label", 139);
    i0.ɵɵtext(67, "Heure de retour");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(68, "input", 140);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(69, DemandeSortiePage_form_84_small_69_Template, 2, 0, "small", 114);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(70, "datalist", 141);
    i0.ɵɵtemplate(71, DemandeSortiePage_form_84_option_71_Template, 1, 1, "option", 142);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(72, "section", 105)(73, "h2", 106);
    i0.ɵɵtext(74, "Objets transport\u00E9s ");
    i0.ɵɵtemplate(75, DemandeSortiePage_form_84_span_75_Template, 2, 1, "span", 143);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(76, DemandeSortiePage_form_84_p_76_Template, 2, 0, "p", 144);
    i0.ɵɵelementStart(77, "div", 145);
    i0.ɵɵtemplate(78, DemandeSortiePage_form_84_div_78_Template, 19, 14, "div", 124);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(79, "button", 125);
    i0.ɵɵlistener("click", function DemandeSortiePage_form_84_Template_button_click_79_listener() { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.ajouterObjet()); });
    i0.ɵɵtext(80, "+ Ajouter un objet");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(81, "section", 105)(82, "h2", 106);
    i0.ɵɵtext(83, "Informations compl\u00E9mentaires");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(84, "div", 108)(85, "label", 146);
    i0.ɵɵtext(86, "Commentaire");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(87, "textarea", 147);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(88, "div", 148)(89, "button", 99);
    i0.ɵɵlistener("click", function DemandeSortiePage_form_84_Template_button_click_89_listener() { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.annuler()); });
    i0.ɵɵtext(90, "Annuler");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(91, "button", 149);
    i0.ɵɵtext(92, "V\u00E9rifier ma demande");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("formGroup", ctx_r1.form);
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("champ--erreur", ctx_r1.invalide("direction_id"));
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r1.directionRecherche || ctx_r1.libelleDirectionBrut(ctx_r1.form.get("direction_id")?.value));
    i0.ɵɵattribute("aria-expanded", ctx_r1.directionsOuvertes)("aria-activedescendant", ctx_r1.directionActiveId)("aria-invalid", ctx_r1.invalide("direction_id"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.directionsOuvertes);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalide("direction_id"));
    i0.ɵɵadvance();
    i0.ɵɵclassProp("champ--erreur", ctx_r1.invalide("type_sortie_id"));
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r1.typesSortie);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalide("type_sortie_id"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.form.get("direction_id")?.value && ctx_r1.directionAvecRattachements() ? 22 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.form.get("direction_id")?.value ? 23 : -1);
    i0.ɵɵadvance();
    i0.ɵɵclassProp("champ--erreur", ctx_r1.invalide("motif"));
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalide("motif"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngForOf", ctx_r1.employes.controls);
    i0.ɵɵadvance(9);
    i0.ɵɵclassProp("champ--erreur", ctx_r1.invalide("adresse_depart") || ctx_r1.invalide("adresse_depart_id"));
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalide("adresse_depart"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalide("adresse_depart_id"));
    i0.ɵɵadvance();
    i0.ɵɵclassProp("champ--erreur", ctx_r1.invalide("date_depart"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("min", ctx_r1.aujourdhui);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalide("date_depart") && ctx_r1.form.get("date_depart")?.hasError("required"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalide("date_depart") && ctx_r1.form.get("date_depart")?.hasError("datePassee"));
    i0.ɵɵadvance();
    i0.ɵɵclassProp("champ--erreur", ctx_r1.invalide("heure_depart"));
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invalide("heure_depart"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngForOf", ctx_r1.destinations.controls);
    i0.ɵɵadvance(3);
    i0.ɵɵclassProp("champ--erreur", ctx_r1.form.errors?.["retourAvantDepart"]);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.form.errors?.["retourAvantDepart"]);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r1.adresses);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", ctx_r1.objets.length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.objets.length === 0);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r1.objets.controls);
    i0.ɵɵadvance(9);
    i0.ɵɵcontrol();
} }
/** Vérifie que l'heure de retour est après celle du départ. */
function retourApresDepart(group) {
    const depart = group.get('heure_depart')?.value;
    const retour = group.get('heure_retour')?.value;
    const erreurs = {};
    if (depart && retour && retour <= depart)
        erreurs['retourAvantDepart'] = true;
    return Object.keys(erreurs).length ? erreurs : null;
}
/** Vérifie que la date de départ n'est pas dans le passé. */
function dateNonPassee(control) {
    if (!control.value)
        return null;
    const aujourdhui = new Date().toISOString().slice(0, 10);
    return control.value < aujourdhui ? { datePassee: true } : null;
}
/** Recherche insensible à la casse et aux accents. */
const normaliser = (s) => (s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
export class DemandeSortiePage {
    fb;
    cdr;
    demandeService;
    router;
    form;
    envoiEnCours = false;
    demandeEnBrouillonId = null;
    soumis = false;
    modeFiche = false;
    messageSucces = '';
    messageErreur = '';
    aujourdhui = new Date().toISOString().slice(0, 10);
    // Listes de référence.
    directions = [];
    directionRecherche = '';
    directionsOuvertes = false;
    chargementDirections = false;
    directionActiveIndex = -1;
    services = [];
    rattachementsDirection = [];
    typesSortie = [];
    adresses = [];
    entitesGeo = [];
    chargementServices = false;
    erreurChargementServices = '';
    get optionsRessource() {
        return this.directionAvecRattachements() ? this.rattachementsDirection : this.services;
    }
    ressourceSelectionnee(id) {
        const champ = this.directionAvecRattachements() ? 'rattachement_direction_id' : 'service_id';
        return Number(this.form.get(champ)?.value) === id;
    }
    constructor(fb, cdr, demandeService, router) {
        this.fb = fb;
        this.cdr = cdr;
        this.demandeService = demandeService;
        this.router = router;
        this.form = this.fb.group({
            // Identité du demandeur et des personnes concernées (contrat API: employes[])
            direction_id: [null, Validators.required],
            service_id: [null, Validators.required],
            rattachement_direction_id: [null],
            employes: this.fb.array([this.nouvelEmploye()]),
            motif: ['', Validators.required],
            // Sortie
            type_sortie_id: [null, Validators.required],
            date_depart: ['', [Validators.required, dateNonPassee]],
            heure_depart: ['', Validators.required],
            heure_retour: [''],
            adresse_depart_id: [null, Validators.required],
            adresse_depart: ['', Validators.required],
            destinations: this.fb.array([this.nouvelleDestination()]),
            objets: this.fb.array([]),
            commentaire: [''],
        }, { validators: retourApresDepart });
        // Changement de direction : on vide le service et on charge ceux de la nouvelle direction.
        this.form.get('direction_id').valueChanges.subscribe((id) => {
            this.viderService();
            this.form.get('rattachement_direction_id').reset(null, { emitEvent: false });
            this.services = [];
            this.rattachementsDirection = this.directions.find((direction) => direction.id === Number(id))?.rattachements ?? [];
            this.chargementServices = false;
            this.erreurChargementServices = '';
            const serviceControl = this.form.get('service_id');
            const rattachementControl = this.form.get('rattachement_direction_id');
            if (this.rattachementsDirection.length) {
                serviceControl.clearValidators();
                rattachementControl.setValidators(Validators.required);
            }
            else {
                serviceControl.setValidators(Validators.required);
                rattachementControl.clearValidators();
                if (id)
                    this.chargerServices(Number(id));
            }
            serviceControl.updateValueAndValidity({ emitEvent: false });
            rattachementControl.updateValueAndValidity({ emitEvent: false });
        });
    }
    ngOnInit() {
        this.chargementDirections = true;
        this.demandeService.chargerDirections().subscribe({
            next: (r) => {
                this.directions = r.data.map((direction) => ({
                    id: direction.id,
                    libelle: direction.nom,
                    code: direction.code,
                    rattachements: (direction.rattachements ?? []).map((rattachement) => ({
                        id: rattachement.id,
                        libelle: rattachement.libelle ?? rattachement.nom ?? rattachement.code ?? `Unité #${rattachement.id}`,
                    })),
                }));
                this.chargementDirections = false;
                this.cdr.markForCheck();
            },
            error: (e) => {
                this.chargementDirections = false;
                this.afficherErreurChargement(e);
            },
        });
        this.demandeService.chargerTypesSortie().subscribe({
            next: (r) => {
                this.typesSortie = r.data.map((t) => ({ id: t.id, label: t.libelle }));
                this.cdr.markForCheck();
            },
            error: (e) => this.afficherErreurChargement(e),
        });
        this.demandeService.chargerEntitesGeographiques().subscribe({
            next: (r) => {
                this.entitesGeo = r.data;
                this.adresses = r.data.map((e) => ({ id: e.id, libelle: e.adresse }));
                this.cdr.markForCheck();
            },
            error: (e) => this.afficherErreurChargement(e),
        });
    }
    afficherErreurChargement(erreur, ressource = 'les listes du formulaire') {
        const message = erreur.status === 401
            ? 'Session expirée ou connexion requise.'
            : erreur.status === 403
                ? `Accès refusé pour charger ${ressource}.`
                : erreur.status === 404
                    ? `La route de l’API pour charger ${ressource} est introuvable.`
                    : erreur.status === 0
                        ? `Impossible de joindre l’API pour charger ${ressource}.`
                        : erreur.status >= 500
                            ? `Le serveur rencontre un problème en chargeant ${ressource}. Réessayez plus tard ou contactez l'administrateur.`
                            : `Impossible de charger ${ressource} (HTTP ${erreur.status}).`;
        this.messageErreur = message;
        this.cdr.markForCheck();
        return message;
    }
    // ───────────── Services de la direction ─────────────
    chargerServices(directionId) {
        this.chargementServices = true;
        this.services = [];
        this.erreurChargementServices = '';
        this.demandeService.chargerServices(directionId).subscribe({
            next: (r) => {
                // Ignore une réponse arrivée après un changement de direction.
                if (this.form.get('direction_id')?.value != directionId)
                    return;
                const services = r.data
                    .filter((service) => service.direction_id == null || Number(service.direction_id) === directionId)
                    .map((x) => ({
                    id: x.id,
                    libelle: x.nom,
                    sigle: x.sigle ?? x.code ?? '',
                }));
                const servicesVus = new Set();
                this.services = services.filter((service) => {
                    const cle = this.cleService(service.libelle);
                    if (servicesVus.has(cle))
                        return false;
                    servicesVus.add(cle);
                    return true;
                });
                const serviceControl = this.form.get('service_id');
                if (this.services.length === 0)
                    serviceControl.clearValidators();
                else
                    serviceControl.setValidators(Validators.required);
                serviceControl.updateValueAndValidity({ emitEvent: false });
                this.chargementServices = false;
                this.erreurChargementServices = '';
                this.cdr.markForCheck();
            },
            error: (e) => {
                if (this.form.get('direction_id')?.value != directionId)
                    return;
                this.chargementServices = false;
                this.erreurChargementServices = this.afficherErreurChargement(e, 'les services de cette direction');
            },
        });
    }
    cleService(libelle) {
        const motsDeLiaison = new Set(['au', 'aux', 'd', 'de', 'des', 'du', 'et', 'la', 'le', 'les', 'service']);
        return libelle
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLocaleLowerCase()
            .match(/[a-z0-9]+/g)
            ?.filter((mot) => !motsDeLiaison.has(mot))
            .map((mot) => {
            const singulier = mot.length > 4 && mot.endsWith('s') ? mot.slice(0, -1) : mot;
            return singulier === 'usager' ? 'usage' : singulier;
        })
            .join(' ') ?? '';
    }
    viderService() {
        this.form.get('service_id').reset(null);
    }
    get directionsFiltrees() {
        const terme = normaliser(this.directionRecherche);
        return terme
            ? this.directions.filter((direction) => normaliser(`${direction.libelle} ${direction.code ?? ''}`).includes(terme))
            : this.directions;
    }
    get directionActiveId() {
        const direction = this.directionsFiltrees[this.directionActiveIndex];
        return direction ? `direction-option-${direction.id}` : null;
    }
    ouvrirListeDirections(input) {
        this.directionRecherche = '';
        this.directionsOuvertes = true;
        const idChoisi = this.form.get('direction_id')?.value;
        this.directionActiveIndex = this.directions.findIndex((direction) => direction.id === idChoisi);
        input.select();
    }
    rechercherDirection(event) {
        const valeur = event.target.value;
        this.directionRecherche = valeur;
        this.directionsOuvertes = true;
        this.directionActiveIndex = this.directionsFiltrees.length > 0 ? 0 : -1;
        const directionChoisie = this.form.get('direction_id')?.value;
        const libelleChoisi = this.libelleDirectionBrut(directionChoisie);
        if (directionChoisie && normaliser(valeur) !== normaliser(libelleChoisi)) {
            this.form.get('direction_id').setValue(null);
        }
    }
    choisirDirection(direction) {
        const controle = this.form.get('direction_id');
        controle.setValue(direction.id);
        controle.markAsTouched();
        this.directionRecherche = '';
        this.directionsOuvertes = false;
        this.directionActiveIndex = -1;
        this.cdr.markForCheck();
    }
    fermerListeDirections() {
        this.directionsOuvertes = false;
        this.directionActiveIndex = -1;
    }
    gererClavierDirections(event) {
        if (event.key === 'Escape') {
            this.fermerListeDirections();
            return;
        }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            this.directionsOuvertes = true;
            if (this.directionsFiltrees.length === 0)
                return;
            const increment = event.key === 'ArrowDown' ? 1 : -1;
            const depart = this.directionActiveIndex < 0
                ? (increment > 0 ? -1 : this.directionsFiltrees.length)
                : this.directionActiveIndex;
            this.directionActiveIndex = (depart + increment + this.directionsFiltrees.length) % this.directionsFiltrees.length;
            return;
        }
        if (event.key === 'Enter' && this.directionsOuvertes) {
            const direction = this.directionsFiltrees[this.directionActiveIndex]
                ?? (this.directionsFiltrees.length === 1 ? this.directionsFiltrees[0] : null);
            if (direction) {
                event.preventDefault();
                this.choisirDirection(direction);
            }
        }
    }
    // ───────────── Listes dynamiques ─────────────
    get destinations() {
        return this.form.get('destinations');
    }
    get employes() { return this.form.get('employes'); }
    nouvelEmploye() {
        return this.fb.group({
            nom: ['', [Validators.required, Validators.maxLength(255)]],
            prenom: ['', [Validators.required, Validators.maxLength(255)]],
            fonction: ['', [Validators.required, Validators.maxLength(255)]],
        });
    }
    ajouterEmploye() { this.employes.push(this.nouvelEmploye()); }
    supprimerEmploye(index) {
        if (this.employes.length > 1)
            this.employes.removeAt(index);
    }
    get objets() {
        return this.form.get('objets');
    }
    nouvelleDestination() {
        return this.fb.group({
            entite_geographique_id: [null],
            adresse: ['', Validators.required],
        });
    }
    idAdresseCorrespondante(valeur) {
        const recherche = normaliser(valeur);
        if (!recherche)
            return null;
        return this.adresses.find((adresse) => normaliser(adresse.libelle) === recherche)?.id ?? null;
    }
    libelleAdresseBrut(id) {
        return this.adresses.find((adresse) => adresse.id == id)?.libelle ?? '';
    }
    saisirAdresseDepart(event) {
        const valeur = event.target.value;
        this.form.get('adresse_depart_id').setValue(this.idAdresseCorrespondante(valeur));
    }
    saisirDestination(event, groupe) {
        const valeur = event.target.value;
        const id = this.idAdresseCorrespondante(valeur);
        groupe.get('entite_geographique_id').setValue(id);
    }
    libelleAdresseSaisie(id, adresse) {
        return adresse?.trim() || this.libelleAdresseBrut(id) || 'Non renseignée';
    }
    libelleDestinationSaisie(groupe) {
        return this.libelleAdresseSaisie(groupe.get('entite_geographique_id')?.value, groupe.get('adresse')?.value);
    }
    nouvelObjet() {
        return this.fb.group({
            designation: ['', [Validators.required, Validators.maxLength(255)]],
            quantite: [1, [Validators.min(1), Validators.pattern(/^\d+$/)]],
            description: [''],
        });
    }
    ajouterDestination() {
        this.destinations.push(this.nouvelleDestination());
    }
    supprimerDestination(i) {
        if (this.destinations.length > 1)
            this.destinations.removeAt(i);
    }
    /** Déplace une étape vers le haut (-1) ou vers le bas (+1). */
    deplacerDestination(i, sens) {
        const j = i + sens;
        if (j < 0 || j >= this.destinations.length)
            return;
        const ctrl = this.destinations.at(i);
        this.destinations.removeAt(i);
        this.destinations.insert(j, ctrl);
    }
    ajouterObjet() {
        this.objets.push(this.nouvelObjet());
    }
    supprimerObjet(i) {
        this.objets.removeAt(i);
    }
    // ───────────── Validation ─────────────
    invalide(nom) {
        const c = this.form.get(nom);
        return !!c && c.invalid && (c.touched || c.dirty || this.soumis);
    }
    invalideItem(groupe, nom) {
        const c = groupe.get(nom);
        return !!c && c.invalid && (c.touched || c.dirty || this.soumis);
    }
    // ───────────── Libellés ─────────────
    libelleEntiteGeo(e) {
        return e?.adresse ?? e?.libelle ?? e?.nom ?? String(e?.id ?? '');
    }
    libelleDirectionBrut(id) {
        return this.directions.find(d => d.id == id)?.libelle ?? '';
    }
    directionAvecRattachements() {
        return this.rattachementsDirection.length > 0;
    }
    libelleRattachement(id) {
        return this.rattachementsDirection.find((rattachement) => rattachement.id == id)?.libelle ?? 'Non renseignée';
    }
    libelleDirection(id) {
        return this.libelleDirectionBrut(id) || 'Non renseignée';
    }
    libelleService(id) {
        const sv = this.services.find(x => x.id == id);
        if (!sv)
            return 'Non renseigné';
        return sv.sigle ? `${sv.sigle} — ${sv.libelle}` : sv.libelle;
    }
    libelleTypeSortie(id) {
        return this.typesSortie.find(t => t.id == id)?.label ?? 'Non renseigné';
    }
    libelleDestination(id) {
        const entite = this.entitesGeo.find(e => e.id == id);
        return entite ? this.libelleEntiteGeo(entite) : 'Non renseignée';
    }
    // ───────────── Fiche détaillée ─────────────
    afficherFiche() {
        this.soumis = true;
        this.messageErreur = '';
        this.messageSucces = '';
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            this.messageErreur = 'Veuillez corriger les champs obligatoires avant de continuer.';
            return;
        }
        this.modeFiche = true;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    modifierDemande() {
        this.modeFiche = false;
        this.messageErreur = '';
    }
    validerDemande() {
        this.soumettre();
    }
    // ───────────── Envoi à l'API ─────────────
    construirePayload() {
        const v = this.form.getRawValue();
        const avecSecondes = (h) => (h && h.length === 5 ? `${h}:00` : h);
        return {
            direction_id: v.direction_id,
            ...(v.service_id ? { service_id: v.service_id } : {}),
            ...(v.rattachement_direction_id ? { rattachement_direction_id: v.rattachement_direction_id } : {}),
            employes: v.employes.map((employe) => ({
                nom: employe.nom.trim(),
                prenom: employe.prenom.trim(),
                fonction: employe.fonction.trim(),
            })),
            motif: v.motif,
            type_sortie_id: v.type_sortie_id,
            adresse_depart_id: v.adresse_depart_id,
            date_depart: v.date_depart,
            heure_depart: avecSecondes(v.heure_depart),
            destinations: v.destinations.map((d, i) => ({
                ...(d.entite_geographique_id ? { entite_geographique_id: d.entite_geographique_id } : {}),
                adresse: d.adresse.trim(),
                ordre: i + 1,
            })),
            heure_retour: avecSecondes(v.heure_retour),
            commentaire: v.commentaire || null,
            objets: v.objets,
        };
    }
    soumettre() {
        if (this.envoiEnCours)
            return;
        // Évite de créer un doublon si la création a réussi mais pas la soumission.
        if (this.demandeEnBrouillonId !== null) {
            this.soumettreBrouillon(this.demandeEnBrouillonId);
            return;
        }
        this.soumis = true;
        this.messageSucces = '';
        this.messageErreur = '';
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            this.messageErreur = 'Veuillez corriger les champs obligatoires.';
            return;
        }
        this.envoiEnCours = true;
        this.demandeService.creer(this.construirePayload()).subscribe({
            next: (reponse) => {
                const id = reponse?.data?.id;
                if (!Number.isInteger(id) || id < 1) {
                    this.envoiEnCours = false;
                    this.messageErreur = 'L’API a créé une réponse invalide. Vérifiez l’historique avant de réessayer.';
                    this.cdr.markForCheck();
                    return;
                }
                this.demandeEnBrouillonId = id;
                this.soumettreBrouillon(id);
            },
            error: (erreur) => {
                this.envoiEnCours = false;
                if (erreur.status === 422 && erreur.error?.errors) {
                    this.messageErreur = Object.values(erreur.error.errors).flat().join(' ');
                }
                else if (erreur.status === 401) {
                    this.messageErreur = 'Session expirée ou connexion requise.';
                }
                else if (erreur.status === 403) {
                    this.messageErreur = 'Vous ne possédez pas la permission de créer une demande.';
                }
                else if (erreur.status === 0 && erreur.error?.name === 'TimeoutError') {
                    this.messageErreur =
                        'L’API n’a pas répondu dans le délai prévu. Vérifiez l’historique avant de réessayer.';
                }
                else if (erreur.status === 0) {
                    this.messageErreur = 'Impossible de joindre l’API. Vérifiez que le serveur est démarré puis réessayez.';
                }
                else {
                    this.messageErreur = erreur.error?.message || 'Erreur lors de l’envoi de la demande.';
                }
                this.cdr.markForCheck();
            },
            complete: () => {
                if (this.demandeEnBrouillonId === null)
                    this.envoiEnCours = false;
                this.cdr.markForCheck();
            },
        });
    }
    soumettreBrouillon(id) {
        this.envoiEnCours = true;
        this.messageErreur = '';
        this.demandeService.soumettre(id).subscribe({
            next: (reponse) => {
                this.envoiEnCours = false;
                this.demandeEnBrouillonId = null;
                this.messageSucces = reponse?.message || 'Demande soumise avec succès.';
                this.cdr.markForCheck();
                void this.router.navigate(['/dashboard/demandes/historique']);
            },
            error: (erreur) => {
                this.envoiEnCours = false;
                if (erreur.status === 401) {
                    this.messageErreur = 'Session expirée ou connexion requise.';
                }
                else if (erreur.status === 403) {
                    this.messageErreur =
                        'La demande est enregistrée en brouillon, mais votre compte ne possède pas la permission de la soumettre.';
                }
                else if (erreur.status === 0 && erreur.error?.name === 'TimeoutError') {
                    this.messageErreur =
                        'La soumission dépasse le délai prévu. La demande reste en brouillon : cliquez de nouveau pour réessayer.';
                }
                else if (erreur.status === 0) {
                    this.messageErreur =
                        'Impossible de joindre l’API. La demande reste en brouillon : vérifiez le serveur puis réessayez.';
                }
                else {
                    this.messageErreur =
                        erreur.error?.message ||
                            'La demande est enregistrée en brouillon, mais sa soumission a échoué. Réessayez.';
                }
                this.cdr.markForCheck();
            },
        });
    }
    // ───────────── Réinitialisation ─────────────
    reinitialiser() {
        this.demandeEnBrouillonId = null;
        this.directionRecherche = '';
        this.directionsOuvertes = false;
        this.directionActiveIndex = -1;
        this.form.reset({
            direction_id: null,
            service_id: null,
            rattachement_direction_id: null,
            motif: '',
            type_sortie_id: null,
            date_depart: '',
            heure_depart: '',
            heure_retour: '',
            adresse_depart_id: null,
            adresse_depart: '',
            commentaire: '',
        });
        this.form.get('service_id').setValidators(Validators.required);
        this.form.get('rattachement_direction_id').clearValidators();
        this.form.get('service_id').updateValueAndValidity({ emitEvent: false });
        this.form.get('rattachement_direction_id').updateValueAndValidity({ emitEvent: false });
        this.services = [];
        this.rattachementsDirection = [];
        this.destinations.clear();
        this.destinations.push(this.nouvelleDestination());
        this.employes.clear();
        this.employes.push(this.nouvelEmploye());
        this.objets.clear();
        this.soumis = false;
    }
    annuler() {
        this.reinitialiser();
        this.messageErreur = '';
    }
    nouvelleDemande() {
        this.reinitialiser();
        this.modeFiche = false;
        this.messageSucces = '';
        this.messageErreur = '';
    }
    ouvrirHistorique() {
        void this.router.navigate(['/dashboard/demandes/historique']);
    }
    static ɵfac = function DemandeSortiePage_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || DemandeSortiePage)(i0.ɵɵdirectiveInject(i1.FormBuilder), i0.ɵɵdirectiveInject(i0.ChangeDetectorRef), i0.ɵɵdirectiveInject(i2.DemandeService), i0.ɵɵdirectiveInject(i3.Router)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: DemandeSortiePage, selectors: [["app-demande-sortie"]], decls: 85, vars: 4, consts: [["directionInput", ""], [1, "page"], ["aria-hidden", "true", 1, "page__fond-images"], ["viewBox", "0 0 1440 900", "preserveAspectRatio", "xMidYMid slice", 1, "molecule-network"], [1, "molecule-network__mesh"], ["d", "M0 180 140 112 264 194 386 108 510 188 630 112 748 194 870 112 992 188 1114 108 1240 186 1360 112 1440 154"], ["d", "M0 180 82 326 264 194 330 342 510 188 574 336 748 194 812 344 992 188 1050 340 1240 186 1304 332 1440 154"], ["d", "M82 326 196 452 330 342 444 470 574 336 690 468 812 344 930 476 1050 340 1170 468 1304 332 1400 438 1440 404"], ["d", "M0 526 82 326 196 452 304 586 444 470 550 600 690 468 798 600 930 476 1040 606 1170 468 1280 596 1400 438 1440 526"], ["d", "M0 526 118 664 196 452 304 586 356 738 550 600 602 748 798 600 850 752 1040 606 1090 748 1280 596 1330 742 1440 664"], ["d", "M0 822 118 664 246 828 356 738 482 850 602 748 724 852 850 752 968 850 1090 748 1214 846 1330 742 1440 822"], ["d", "M82 326 304 586 550 600 798 600 1040 606 1280 596"], ["d", "M264 194 330 342 444 470 550 600 602 748 724 852M510 188 574 336 690 468 798 600 850 752 968 850"], ["d", "M992 188 1050 340 1170 468 1280 596 1330 742 1440 822M1240 186 1304 332 1400 438 1330 742"], [1, "molecule-network__nodes"], ["cx", "82", "cy", "326", "r", "3"], ["cx", "140", "cy", "112", "r", "2.5"], ["cx", "196", "cy", "452", "r", "4"], ["cx", "264", "cy", "194", "r", "3.5"], ["cx", "330", "cy", "342", "r", "3"], ["cx", "356", "cy", "738", "r", "3.5"], ["cx", "444", "cy", "470", "r", "4"], ["cx", "510", "cy", "188", "r", "3"], ["cx", "550", "cy", "600", "r", "3.5"], ["cx", "574", "cy", "336", "r", "3"], ["cx", "602", "cy", "748", "r", "4"], ["cx", "690", "cy", "468", "r", "3.5"], ["cx", "748", "cy", "194", "r", "3"], ["cx", "798", "cy", "600", "r", "4"], ["cx", "850", "cy", "752", "r", "3"], ["cx", "870", "cy", "112", "r", "2.5"], ["cx", "930", "cy", "476", "r", "3.5"], ["cx", "992", "cy", "188", "r", "3"], ["cx", "1040", "cy", "606", "r", "4"], ["cx", "1050", "cy", "340", "r", "3"], ["cx", "1090", "cy", "748", "r", "3.5"], ["cx", "1170", "cy", "468", "r", "4"], ["cx", "1240", "cy", "186", "r", "3"], ["cx", "1280", "cy", "596", "r", "3.5"], ["cx", "1304", "cy", "332", "r", "3"], ["cx", "1330", "cy", "742", "r", "4"], ["cx", "1400", "cy", "438", "r", "3.5"], ["transform", "translate(180 278)", 1, "molecule", "molecule--one"], ["d", "M0 0 44-28 91-2 137-34"], ["cx", "0", "cy", "0", "r", "7"], ["cx", "44", "cy", "-28", "r", "4"], ["cx", "91", "cy", "-2", "r", "6"], ["cx", "137", "cy", "-34", "r", "4"], ["cx", "91", "cy", "-2", "r", "2"], ["transform", "translate(1120 270)", 1, "molecule", "molecule--two"], ["d", "M0 0 38 32 84 8 126 42"], ["cx", "0", "cy", "0", "r", "5"], ["cx", "38", "cy", "32", "r", "7"], ["cx", "84", "cy", "8", "r", "4"], ["cx", "126", "cy", "42", "r", "6"], ["transform", "translate(460 770)", 1, "molecule", "molecule--three"], ["d", "M0 0 36-36 78-14 112-52"], ["cx", "0", "cy", "0", "r", "6"], ["cx", "36", "cy", "-36", "r", "4"], ["cx", "78", "cy", "-14", "r", "7"], ["cx", "112", "cy", "-52", "r", "4"], ["transform", "translate(1280 690)", 1, "molecule", "molecule--four"], ["d", "M0 0 42 24 83-8 126 18"], ["cx", "0", "cy", "0", "r", "4"], ["cx", "42", "cy", "24", "r", "6"], ["cx", "83", "cy", "-8", "r", "4"], ["cx", "126", "cy", "18", "r", "7"], [1, "shooting-star", "shooting-star--one"], [1, "shooting-star", "shooting-star--two"], [1, "shooting-star", "shooting-star--three"], [1, "shooting-star", "shooting-star--four"], [1, "page__header"], [1, "page__titre"], [1, "page__actions"], ["type", "button", 1, "btn-historique", 3, "click"], ["aria-hidden", "true", 1, "icone-historique"], ["class", "message-succes", "role", "status", 4, "ngIf"], ["class", "message-erreur", "role", "alert", 4, "ngIf"], ["class", "fiche", 4, "ngIf"], ["class", "card", "novalidate", "", 3, "formGroup", "ngSubmit", 4, "ngIf"], ["role", "status", 1, "message-succes"], ["type", "button", 1, "btn-nouvelle-demande", 3, "click"], ["aria-hidden", "true"], ["role", "alert", 1, "message-erreur"], [1, "fiche"], [1, "fiche__header"], [1, "fiche__statut"], [1, "fiche__section"], [1, "fiche__grille"], ["class", "fiche__champ", 4, "ngFor", "ngForOf"], [1, "fiche__champ"], ["class", "fiche__champ", 4, "ngIf"], [1, "fiche__champ", "fiche__champ--large"], [1, "fiche__destinations"], [4, "ngFor", "ngForOf"], ["class", "fiche__vide", 4, "ngIf"], ["class", "fiche__table-conteneur", 4, "ngIf"], ["class", "fiche__section", 4, "ngIf"], [1, "fiche__actions"], ["type", "button", 1, "btn", "btn--neutre", 3, "click"], ["type", "button", 1, "btn", "btn--primaire", 3, "click", "disabled"], [1, "fiche__vide"], [1, "fiche__table-conteneur"], [1, "fiche__table"], ["novalidate", "", 1, "card", 3, "ngSubmit", "formGroup"], [1, "etape"], [1, "card__titre"], [1, "grille"], [1, "champ"], ["for", "direction-search"], [1, "direction-picker"], ["type", "hidden", "formControlName", "direction_id"], ["id", "direction-search", "type", "search", "role", "combobox", "aria-autocomplete", "list", "aria-controls", "direction-options", "placeholder", "Rechercher ou s\u00E9lectionner une direction", "autocomplete", "off", 3, "focus", "input", "keydown", "blur", "value"], ["id", "direction-options", "class", "direction-picker__options", "role", "listbox", 4, "ngIf"], ["class", "erreur", 4, "ngIf"], ["for", "type_sortie_id"], ["id", "type_sortie_id", "formControlName", "type_sortie_id"], [3, "ngValue"], [3, "ngValue", 4, "ngFor", "ngForOf"], [1, "champ", "services", 3, "champ--erreur"], ["for", "motif"], ["id", "motif", "type", "text", "formControlName", "motif", "placeholder", "Saisir le motif de la sortie"], ["formArrayName", "employes"], [1, "sous-titre"], ["class", "bloc-dynamique", 3, "formGroupName", 4, "ngFor", "ngForOf"], ["type", "button", 1, "btn", "btn--ajout", 3, "click"], [1, "grille", "grille--depart"], ["for", "adresse_depart_search"], ["id", "adresse_depart_search", "type", "text", "list", "adresses-reference", "formControlName", "adresse_depart", "placeholder", "Saisir une adresse ou choisir une suggestion", "autocomplete", "off", 3, "input"], ["type", "hidden", "formControlName", "adresse_depart_id"], ["for", "date_depart"], ["id", "date_depart", "type", "date", "formControlName", "date_depart", 3, "min"], ["for", "heure_depart"], ["id", "heure_depart", "type", "time", "formControlName", "heure_depart"], [1, "destinations-layout"], [1, "destinations-layout__liste"], ["formArrayName", "destinations", 1, "destinations"], ["class", "destination", 3, "formGroupName", 4, "ngFor", "ngForOf"], [1, "champ", "champ--retour"], ["for", "heure_retour"], ["id", "heure_retour", "type", "time", "formControlName", "heure_retour"], ["id", "adresses-reference"], [3, "value", 4, "ngFor", "ngForOf"], ["class", "compteur", 4, "ngIf"], ["class", "vide", 4, "ngIf"], ["formArrayName", "objets"], ["for", "commentaire"], ["id", "commentaire", "rows", "3", "formControlName", "commentaire", "placeholder", "Pr\u00E9cisions utiles\u2026"], [1, "actions"], ["type", "submit", 1, "btn", "btn--primaire"], ["id", "direction-options", "role", "listbox", 1, "direction-picker__options"], ["class", "direction-picker__state", 4, "ngIf"], ["type", "button", "class", "direction-picker__option", "role", "option", 3, "id", "direction-picker__option--selected", "direction-picker__option--active", "mousedown", "click", 4, "ngFor", "ngForOf"], [1, "direction-picker__state"], ["type", "button", "role", "option", 1, "direction-picker__option", 3, "mousedown", "click", "id"], [1, "erreur"], [1, "champ", "services"], ["id", "services_label", 1, "services__titre"], [1, "services__titre-label"], ["aria-hidden", "true", 1, "bi", "bi-diagram-3"], [1, "services__compte"], [1, "services__etat"], ["role", "alert", 1, "services__etat", "erreur"], ["role", "radiogroup", "aria-labelledby", "services_label", 1, "services__grille"], [1, "service-choice-btn", "service-choice-btn--neutral", 3, "service-choice-btn--active"], [1, "service-choice-btn", "service-choice-btn--neutral"], ["aria-hidden", "true", 1, "service-choice-btn__fold"], ["type", "radio", 1, "service-choice-btn__radio", 3, "formControlName", "value"], [1, "service-choice-btn__inner"], [1, "service-choice-btn__name"], [1, "bloc-dynamique", 3, "formGroupName"], [1, "grille", "grille--3"], [3, "for"], ["formControlName", "nom", "maxlength", "255", "placeholder", "Nom", 3, "id"], ["formControlName", "prenom", "maxlength", "255", "placeholder", "Pr\u00E9nom", 3, "id"], ["formControlName", "fonction", "maxlength", "255", "placeholder", "Fonction", 3, "id"], ["type", "button", 1, "btn", "btn--retirer", 3, "click", "disabled"], [1, "destination", 3, "formGroupName"], ["aria-hidden", "true", 1, "destination__num"], [1, "champ", "destination__champ"], ["type", "text", "list", "adresses-reference", "formControlName", "adresse", "placeholder", "Saisir une destination ou choisir une suggestion", "autocomplete", "off", 3, "input", "id"], ["type", "hidden", "formControlName", "entite_geographique_id"], [1, "destination__actions"], ["type", "button", "title", "Monter", 1, "btn", "btn--icone", 3, "click", "disabled"], ["type", "button", "title", "Descendre", 1, "btn", "btn--icone", 3, "click", "disabled"], ["type", "button", "title", "Supprimer", 1, "btn", "btn--icone", "btn--danger", 3, "click", "disabled"], [3, "value"], [1, "compteur"], [1, "vide"], [1, "grille", "grille--objet"], ["formControlName", "designation", "maxlength", "255", "placeholder", "Saisir la d\u00E9signation", 3, "id"], ["type", "number", "min", "1", "step", "1", "formControlName", "quantite", "placeholder", "1", 3, "id"], ["formControlName", "description", "placeholder", "Poids, dimensions, pr\u00E9cautions\u2026", 3, "id"], ["type", "button", 1, "btn", "btn--retirer", 3, "click"]], template: function DemandeSortiePage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 1)(1, "div", 2);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(2, "svg", 3)(3, "g", 4);
            i0.ɵɵelement(4, "path", 5)(5, "path", 6)(6, "path", 7)(7, "path", 8)(8, "path", 9)(9, "path", 10)(10, "path", 11)(11, "path", 12)(12, "path", 13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "g", 14);
            i0.ɵɵelement(14, "circle", 15)(15, "circle", 16)(16, "circle", 17)(17, "circle", 18)(18, "circle", 19)(19, "circle", 20)(20, "circle", 21)(21, "circle", 22)(22, "circle", 23)(23, "circle", 24)(24, "circle", 25)(25, "circle", 26)(26, "circle", 27)(27, "circle", 28)(28, "circle", 29)(29, "circle", 30)(30, "circle", 31)(31, "circle", 32)(32, "circle", 33)(33, "circle", 34)(34, "circle", 35)(35, "circle", 36)(36, "circle", 37)(37, "circle", 38)(38, "circle", 39)(39, "circle", 40)(40, "circle", 41);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(41, "g", 42);
            i0.ɵɵelement(42, "path", 43)(43, "circle", 44)(44, "circle", 45)(45, "circle", 46)(46, "circle", 47)(47, "circle", 48);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(48, "g", 49);
            i0.ɵɵelement(49, "path", 50)(50, "circle", 51)(51, "circle", 52)(52, "circle", 53)(53, "circle", 54);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(54, "g", 55);
            i0.ɵɵelement(55, "path", 56)(56, "circle", 57)(57, "circle", 58)(58, "circle", 59)(59, "circle", 60);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(60, "g", 61);
            i0.ɵɵelement(61, "path", 62)(62, "circle", 63)(63, "circle", 64)(64, "circle", 65)(65, "circle", 66);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelement(66, "span", 67)(67, "span", 68)(68, "span", 69)(69, "span", 70);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(70, "header", 71)(71, "div", 72)(72, "h1");
            i0.ɵɵtext(73, "Demande de sortie");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(74, "p");
            i0.ɵɵtext(75, "Organisez votre d\u00E9placement en quelques \u00E9tapes.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(76, "div", 73)(77, "button", 74);
            i0.ɵɵlistener("click", function DemandeSortiePage_Template_button_click_77_listener() { return ctx.ouvrirHistorique(); });
            i0.ɵɵelementStart(78, "span", 75);
            i0.ɵɵtext(79, "\u25F7");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(80, " Historique de mes demandes ");
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(81, DemandeSortiePage_div_81_Template, 8, 1, "div", 76)(82, DemandeSortiePage_div_82_Template, 2, 1, "div", 77)(83, DemandeSortiePage_section_83_Template, 72, 19, "section", 78)(84, DemandeSortiePage_form_84_Template, 93, 40, "form", 79);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(81);
            i0.ɵɵproperty("ngIf", ctx.messageSucces);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.messageErreur);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.modeFiche);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.modeFiche);
        } }, dependencies: [CommonModule, i4.NgForOf, i4.NgIf, ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.SelectControlValueAccessor, i1.RadioControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.MaxLengthValidator, i1.MinValidator, i1.FormGroupDirective, i1.FormControlName, i1.FormGroupName, i1.FormArrayName, i4.DatePipe], styles: ["$turquoise: #2563eb;\r\n$turquoise-fonce: #1d4ed8;\r\n$bleu-ciel: #e8f0ff;\r\n$titre: #123052;\r\n$texte: #34465b;\r\n$secondaire: #718096;\r\n$bordure: #d7e2eb;\r\n$fond: #f8fafc;\r\n$erreur: #c62828;\r\n\r\n[_nghost-%COMP%] {\r\n  position: relative;\r\n  isolation: isolate;\r\n  display: block;\r\n  box-sizing: border-box;\r\n  width: calc(100vw - 260px);\r\n  min-height: 100vh;\r\n  margin: -2rem 0;\r\n  margin-left: calc(130px - 50vw + 50%);\r\n  padding: 2rem 1.5rem;\r\n  overflow: hidden;\r\n  background:\r\n    radial-gradient(ellipse at 75% 20%, rgb(0 153 255 / 30%), transparent 45%),\r\n    radial-gradient(ellipse at 14% 82%, rgb(17 94 190 / 30%), transparent 42%),\r\n    linear-gradient(135deg, #073b82 0%, #06428f 48%, #052b68 100%);\r\n  color: $texte;\r\n  font-family: \"Segoe UI\", Arial, sans-serif;\r\n}\r\n\r\n*[_ngcontent-%COMP%] {\r\n  box-sizing: border-box;\r\n}\r\n\r\n.page[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  max-width: 1150px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.page[_ngcontent-%COMP%]    > [_ngcontent-%COMP%]:not(.page__fond-images) {\r\n  position: relative;\r\n  z-index: 1;\r\n}\r\n\r\n.page__header[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 1rem;\r\n  margin-bottom: 1.75rem;\r\n\r\n  h1[_ngcontent-%COMP%] {\r\n    width: fit-content;\r\n    margin: 0;\r\n    color: #fff;\r\n    font-size: clamp(1.9rem, 3.5vw, 2.65rem);\r\n    font-weight: 800;\r\n    letter-spacing: -0.055em;\r\n    line-height: 1.12;\r\n    text-shadow: 0 2px 18px rgb(0 0 0 / 25%);\r\n  }\r\n\r\n  p[_ngcontent-%COMP%] {\r\n    margin: 0;\r\n    color: rgb(239 246 255 / 86%);\r\n    font-size: 0.98rem;\r\n  }\r\n}\r\n\r\n.page__titre[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 0.55rem 0 0;\r\n  color: rgb(239 246 255 / 86%);\r\n  font-size: 0.98rem;\r\n}\r\n\r\n.page__actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 0.75rem;\r\n}\r\n\r\n.btn-nouvelle-demande[_ngcontent-%COMP%] {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  padding: 13px 18px;\r\n  border: 1px solid #1d4ed8;\r\n  border-radius: 14px;\r\n  background: linear-gradient(110deg, #3478f6, #2453dc);\r\n  color: #fff;\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\r\n\r\n.btn-nouvelle-demande[_ngcontent-%COMP%]:hover {\r\n  background: linear-gradient(110deg, #2563eb, #1d4ed8);\r\n}\r\n\r\n.btn-historique[_ngcontent-%COMP%] {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  padding: 13px 18px;\r\n  border: 1px solid #1d4ed8;\r\n  border-radius: 14px;\r\n  background: linear-gradient(110deg, #3478f6, #2453dc);\r\n  color: white;\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n  transition: background 0.2s ease;\r\n}\r\n\r\n.btn-historique[_ngcontent-%COMP%]:hover {\r\n  background: linear-gradient(110deg, #2563eb, #1d4ed8);\r\n}\r\n\r\n.icone-historique[_ngcontent-%COMP%] {\r\n  font-size: 22px;\r\n}\r\n\r\n.req[_ngcontent-%COMP%] {\r\n  color: $erreur;\r\n}\r\n\r\n.card[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 1.25rem;\r\n  border: 0;\r\n  background: transparent;\r\n  box-shadow: none;\r\n}\r\n\r\n.etape[_ngcontent-%COMP%] {\r\n  padding: 1.75rem;\r\n  border: 1px solid rgb(255 255 255 / 72%);\r\n  border-radius: 16px;\r\n  background: rgb(255 255 255 / 72%);\r\n  -webkit-backdrop-filter: blur(10px) saturate(125%);\r\n  backdrop-filter: blur(10px) saturate(125%);\r\n  color: #17324f;\r\n  box-shadow: 0 12px 32px rgb(5 20 46 / 14%);\r\n  transition: box-shadow 0.2s ease;\r\n\r\n  &[_ngcontent-%COMP%]:focus-within {\r\n    box-shadow: 0 12px 30px rgb(35 72 135 / 9%);\r\n  }\r\n}\r\n\r\n.card__titre[_ngcontent-%COMP%] {\r\n  margin: 0 0 1.4rem;\r\n  padding-bottom: 0.85rem;\r\n  border-bottom: 1px solid #e9eff5;\r\n  color: $titre;\r\n  font-size: 1.25rem;\r\n  font-weight: 700;\r\n}\r\n\r\n.description[_ngcontent-%COMP%] {\r\n  margin: -0.65rem 0 1.2rem;\r\n  color: #435a73;\r\n  font-size: 0.92rem;\r\n  line-height: 1.6;\r\n}\r\n\r\n.grille[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 0.25rem 1.5rem;\r\n}\r\n\r\n.grille--depart[_ngcontent-%COMP%] {\r\n  grid-template-columns: 1.5fr 1fr 1fr 1fr;\r\n}\r\n\r\n.grille--3[_ngcontent-%COMP%] {\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n}\r\n\r\n.grille--2[_ngcontent-%COMP%] {\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n}\r\n\r\n.champ[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-width: 0;\r\n  margin-bottom: 1.15rem;\r\n\r\n  label[_ngcontent-%COMP%] {\r\n    margin-bottom: 0.55rem;\r\n    color: $titre;\r\n    font-size: 0.94rem;\r\n    font-weight: 600;\r\n  }\r\n\r\n  label[_ngcontent-%COMP%], .services__titre[_ngcontent-%COMP%] {\r\n    letter-spacing: 0.005em;\r\n  }\r\n\r\n  input[_ngcontent-%COMP%], \r\n   select[_ngcontent-%COMP%], \r\n   textarea[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    min-height: 3rem;\r\n    padding: 0.75rem 0.9rem;\r\n    border: 1px solid #cbd5e1;\r\n    border-radius: 10px;\r\n    background: #fff;\r\n    color: $texte;\r\n    font-family: inherit;\r\n    font-size: 0.95rem;\r\n    transition: border-color 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease;\r\n\r\n    &[_ngcontent-%COMP%]:hover:not(:focus):not(:disabled) {\r\n      border-color: #94a3b8;\r\n    }\r\n\r\n    &[_ngcontent-%COMP%]::placeholder {\r\n      color: #98a5b4;\r\n    }\r\n\r\n    &[_ngcontent-%COMP%]:focus {\r\n      outline: none;\r\n      border-color: #315fbd;\r\n      background: #fff;\r\n      box-shadow: 0 0 0 3px rgb(49 95 189 / 14%);\r\n    }\r\n  }\r\n\r\n  textarea[_ngcontent-%COMP%] {\r\n    min-height: 6rem;\r\n    resize: vertical;\r\n  }\r\n\r\n  &--erreur[_ngcontent-%COMP%] {\r\n    input[_ngcontent-%COMP%], \r\n   select[_ngcontent-%COMP%], \r\n   textarea[_ngcontent-%COMP%] {\r\n      border-color: $erreur;\r\n      background: #fffafa;\r\n\r\n      &[_ngcontent-%COMP%]:focus {\r\n        box-shadow: 0 0 0 3px rgb(198 40 40 / 12%);\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n.direction-picker[_ngcontent-%COMP%] {\r\n  position: relative;\r\n}\r\n\r\n.direction-picker[_ngcontent-%COMP%]   input[type='hidden'][_ngcontent-%COMP%] {\r\n  display: none;\r\n}\r\n\r\n.direction-picker__options[_ngcontent-%COMP%] {\r\n  position: absolute;\r\n  z-index: 20;\r\n  top: calc(100% + 0.35rem);\r\n  right: 0;\r\n  left: 0;\r\n  max-height: 16rem;\r\n  overflow-y: auto;\r\n  padding: 0.35rem;\r\n  border: 1px solid #cbd5e1;\r\n  border-radius: 10px;\r\n  background: #fff;\r\n  box-shadow: 0 12px 28px rgb(15 35 65 / 14%);\r\n}\r\n\r\n.direction-picker__option[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 0.75rem;\r\n  width: 100%;\r\n  padding: 0.7rem 0.75rem;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  background: transparent;\r\n  color: $texte;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n\r\n  code[_ngcontent-%COMP%] {\r\n    flex: none;\r\n    padding: 0.15rem 0.4rem;\r\n    border-radius: 5px;\r\n    background: #f1f5f9;\r\n    color: #52647b;\r\n    font-size: 0.78rem;\r\n  }\r\n\r\n  &[_ngcontent-%COMP%]:hover, \r\n   &[_ngcontent-%COMP%]:focus-visible, \r\n   &--active[_ngcontent-%COMP%] {\r\n    outline: none;\r\n    background: #f0f5ff;\r\n    color: #173b73;\r\n  }\r\n\r\n  &--selected[_ngcontent-%COMP%] {\r\n    background: #eaf1ff;\r\n    color: #173b73;\r\n    font-weight: 650;\r\n  }\r\n}\r\n\r\n.direction-picker__state[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  padding: 0.75rem;\r\n  color: #435a73;\r\n  font-size: 0.9rem;\r\n}\r\n\r\n.services[_ngcontent-%COMP%] {\r\n  padding: 1rem 1.1rem;\r\n  border: 1px solid #dbe4f0;\r\n  border-radius: 12px;\r\n  background: #fbfcfe;\r\n}\r\n\r\n.services__titre[_ngcontent-%COMP%] {\r\n  display: block;\r\n  margin-bottom: 0.75rem;\r\n  color: $titre;\r\n  font-weight: 650;\r\n}\r\n\r\n.services__etat[_ngcontent-%COMP%] {\r\n  margin: 0.5rem 0;\r\n  color: #435a73;\r\n  font-size: 0.9rem;\r\n}\r\n\r\n.services__grille[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));\r\n  gap: 0.7rem;\r\n}\r\n\r\n.service-carte[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 0.7rem;\r\n  min-height: 3.25rem;\r\n  padding: 0.7rem 0.85rem;\r\n  border: 1px solid #d5deeb;\r\n  border-radius: 9px;\r\n  background: #fff;\r\n  color: $texte;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n  transition: border-color 0.18s ease, background-color 0.18s ease, box-shadow 0.18s ease;\r\n\r\n  &[_ngcontent-%COMP%]:hover {\r\n    border-color: #8da9dc;\r\n    background: #f8faff;\r\n  }\r\n\r\n  &[_ngcontent-%COMP%]:focus-visible {\r\n    outline: 3px solid rgb(49 95 189 / 18%);\r\n    outline-offset: 2px;\r\n  }\r\n\r\n  &--active[_ngcontent-%COMP%] {\r\n    border-color: #315fbd;\r\n    background: #f0f5ff;\r\n    box-shadow: inset 0 0 0 1px #315fbd;\r\n    color: #173b73;\r\n  }\r\n}\r\n\r\n.service-carte__sigle[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  flex: none;\r\n  min-width: 2.2rem;\r\n  min-height: 2.2rem;\r\n  place-items: center;\r\n  border: 1px solid #d7e3f7;\r\n  border-radius: 7px;\r\n  background: #f0f5ff;\r\n  color: #315fbd;\r\n  font-size: 0.78rem;\r\n}\r\n\r\n.erreur[_ngcontent-%COMP%] {\r\n  margin-top: 0.4rem;\r\n  color: $erreur;\r\n  font-size: 0.84rem;\r\n  line-height: 1.4;\r\n}\r\n\r\n.ligne-dynamique[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr) auto;\r\n  align-items: start;\r\n  gap: 1rem;\r\n}\r\n\r\n.bloc-dynamique[_ngcontent-%COMP%] {\r\n  margin-bottom: 1rem;\r\n  padding: 1rem;\r\n  border: 1px solid #d8e1ed;\r\n  border-radius: 12px;\r\n  background: #fcfdff;\r\n  box-shadow: inset 0 1px 2px rgb(23 38 56 / 2%);\r\n}\r\n\r\n.vide[_ngcontent-%COMP%] {\r\n  margin: 0 0 1rem;\r\n  padding: 1.4rem;\r\n  border: 1px dashed #b9c7d8;\r\n  border-radius: 10px;\r\n  background: #fcfdff;\r\n  color: $secondaire;\r\n  text-align: center;\r\n}\r\n\r\n.btn[_ngcontent-%COMP%] {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  align-self: flex-start;\r\n  min-height: 2.8rem;\r\n  padding: 0.7rem 1.1rem;\r\n  border: 1px solid transparent;\r\n  border-radius: 8px;\r\n  font-family: inherit;\r\n  font-size: 0.94rem;\r\n  font-weight: 600;\r\n  cursor: pointer;\r\n  transition: background 0.2s, border-color 0.2s;\r\n\r\n  &[_ngcontent-%COMP%]:focus-visible {\r\n    outline: 3px solid rgb(21 156 154 / 25%);\r\n    outline-offset: 2px;\r\n  }\r\n\r\n  &[_ngcontent-%COMP%]:disabled {\r\n    cursor: not-allowed;\r\n    opacity: 0.6;\r\n  }\r\n}\r\n\r\n.btn--ajout[_ngcontent-%COMP%] {\r\n  border-color: $turquoise;\r\n  background: #fff;\r\n  color: $turquoise-fonce;\r\n\r\n  &[_ngcontent-%COMP%]:hover {\r\n    background: $bleu-ciel;\r\n  }\r\n}\r\n\r\n.btn--retirer[_ngcontent-%COMP%] {\r\n  margin-top: 1.6rem;\r\n  border-color: #f0caca;\r\n  background: #fff;\r\n  color: $erreur;\r\n\r\n  &[_ngcontent-%COMP%]:hover {\r\n    background: #fff3f3;\r\n  }\r\n}\r\n\r\n.btn--neutre[_ngcontent-%COMP%] {\r\n  border-color: $bordure;\r\n  background: #fff;\r\n  color: $texte;\r\n\r\n  &[_ngcontent-%COMP%]:hover {\r\n    background: $fond;\r\n  }\r\n}\r\n\r\n.btn--primaire[_ngcontent-%COMP%] {\r\n  min-width: 210px;\r\n  border-radius: 14px;\r\n  background: linear-gradient(110deg, #3478f6, #2453dc);\r\n  color: #fff;\r\n\r\n  &[_ngcontent-%COMP%]:hover:not(:disabled) {\r\n    background: linear-gradient(110deg, #2563eb, #1d4ed8);\r\n  }\r\n}\r\n\r\n.actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 1rem;\r\n  padding-top: 1.25rem;\r\n  border-top: 1px solid #dce5ef;\r\n}\r\n\r\n@media (max-width: 850px) {\r\n  [_nghost-%COMP%] {\r\n    padding: 1.25rem 1rem;\r\n  }\r\n\r\n  .destinations-layout[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .grille--depart[_ngcontent-%COMP%], \r\n   .grille--3[_ngcontent-%COMP%] {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  }\r\n}\r\n\r\n@media (max-width: 600px) {\r\n  .etape[_ngcontent-%COMP%] {\r\n    padding: 1.1rem;\r\n  }\r\n\r\n  .grille[_ngcontent-%COMP%], \r\n   .grille--depart[_ngcontent-%COMP%], \r\n   .grille--3[_ngcontent-%COMP%], \r\n   .grille--2[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .ligne-dynamique[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr;\r\n    gap: 0;\r\n  }\r\n\r\n  .btn--retirer[_ngcontent-%COMP%] {\r\n    margin-top: 0;\r\n    margin-bottom: 1rem;\r\n  }\r\n\r\n  .actions[_ngcontent-%COMP%] {\r\n    flex-direction: column-reverse;\r\n\r\n    .btn[_ngcontent-%COMP%] {\r\n      width: 100%;\r\n    }\r\n  }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  *[_ngcontent-%COMP%], \r\n   *[_ngcontent-%COMP%]::before, \r\n   *[_ngcontent-%COMP%]::after {\r\n    transition: none !important;\r\n  }\r\n\r\n}\r\n.message-succes[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 0.75rem;\r\n  padding: 12px 16px;\r\n  margin-bottom: 16px;\r\n  color: #166534;\r\n  background: #dcfce7;\r\n  border-radius: 8px;\r\n}\r\n\r\n.message-erreur[_ngcontent-%COMP%] {\r\n  padding: 12px 16px;\r\n  margin-bottom: 16px;\r\n  color: #991b1b;\r\n  background: #fee2e2;\r\n  border-radius: 8px;\r\n}\r\n\r\n.fiche[_ngcontent-%COMP%] {\r\n  max-width: 1100px;\r\n  margin: 0 auto 28px;\r\n  padding: 32px;\r\n  background: #fff;\r\n  border: 1px solid #e2e8f0;\r\n  border-radius: 14px;\r\n  box-shadow: 0 8px 28px rgba(15, 35, 65, 0.06);\r\n  color: #243247;\r\n}\r\n\r\n.fiche__header[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 20px;\r\n  padding-bottom: 26px;\r\n  border-bottom: 2px solid #e7edf5;\r\n}\r\n\r\n.fiche__sur-titre[_ngcontent-%COMP%] {\r\n  color: #416b9c;\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n  letter-spacing: 1.2px;\r\n}\r\n\r\n.fiche__header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\r\n  margin: 10px 0;\r\n  color: #17365d;\r\n  font-size: 25px;\r\n  line-height: 1.35;\r\n}\r\n\r\n.fiche__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  color: #68778a;\r\n  font-size: 14px;\r\n}\r\n\r\n.fiche__statut[_ngcontent-%COMP%] {\r\n  flex-shrink: 0;\r\n  padding: 8px 13px;\r\n  border-radius: 20px;\r\n  background: #fff4d6;\r\n  color: #875b00;\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n}\r\n\r\n.fiche__section[_ngcontent-%COMP%] {\r\n  padding: 24px 0;\r\n  border-bottom: 1px solid #e8edf3;\r\n}\r\n\r\n.fiche__section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\r\n  margin: 0 0 20px;\r\n  color: #17365d;\r\n  font-size: 16px;\r\n  font-weight: 700;\r\n}\r\n\r\n.fiche__grille[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 20px 28px;\r\n}\r\n\r\n.fiche__champ[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 7px;\r\n  min-width: 0;\r\n}\r\n\r\n.fiche__champ[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%], \r\n.fiche__destinations[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\r\n  color: #718096;\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n}\r\n\r\n.fiche__champ[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  overflow-wrap: anywhere;\r\n  color: #243247;\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n}\r\n\r\n.fiche__champ[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  color: #243247;\r\n  font-size: 14px;\r\n  white-space: pre-wrap;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.fiche__champ--large[_ngcontent-%COMP%] {\r\n  grid-column: 1 / -1;\r\n}\r\n\r\n.fiche__destinations[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  gap: 12px;\r\n  margin: 0;\r\n  padding-left: 24px;\r\n}\r\n\r\n.fiche__destinations[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\r\n  padding-left: 5px;\r\n}\r\n\r\n.fiche__destinations[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  display: block;\r\n  margin-top: 5px;\r\n  font-size: 14px;\r\n}\r\n\r\n.fiche__table-conteneur[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  overflow-x: auto;\r\n}\r\n\r\n.fiche__table[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  border-collapse: collapse;\r\n  font-size: 13px;\r\n}\r\n\r\n.fiche__table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\r\n  background: #f0f5fb;\r\n  color: #29496f;\r\n  text-align: left;\r\n  font-weight: 700;\r\n}\r\n\r\n.fiche__table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \r\n.fiche__table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\r\n  padding: 13px 14px;\r\n  border-bottom: 1px solid #e5ebf2;\r\n  vertical-align: top;\r\n}\r\n\r\n.fiche__table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.fiche__vide[_ngcontent-%COMP%] {\r\n  color: #718096;\r\n  font-size: 14px;\r\n}\r\n\r\n.fiche__actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 12px;\r\n  padding-top: 25px;\r\n}\r\n\r\n@media (max-width: 650px) {\r\n  .fiche[_ngcontent-%COMP%] {\r\n    padding: 20px 16px;\r\n  }\r\n\r\n  .fiche__header[_ngcontent-%COMP%] {\r\n    flex-direction: column;\r\n  }\r\n\r\n  .page__header[_ngcontent-%COMP%] {\r\n    align-items: flex-start;\r\n    flex-direction: column;\r\n  }\r\n\r\n  .btn-historique[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n  }\r\n\r\n  .page__actions[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    flex-direction: column;\r\n  }\r\n\r\n  .page__actions[_ngcontent-%COMP%]   .btn-nouvelle-demande[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n  }\r\n\r\n  .fiche__header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\r\n    font-size: 21px;\r\n  }\r\n\r\n  .fiche__grille[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .fiche__champ--large[_ngcontent-%COMP%] {\r\n    grid-column: auto;\r\n  }\r\n\r\n  .fiche__actions[_ngcontent-%COMP%] {\r\n    flex-direction: column-reverse;\r\n  }\r\n\r\n  .fiche__actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n  }\r\n}", "// Styles compl\u00E9mentaires du formulaire \u00AB Demande de sortie \u00BB.\r\n// Charg\u00E9 apr\u00E8s demande-sortie.page.scss (voir styleUrls du composant) :\r\n// il n'y a plus rien \u00E0 coller dans l'ancien fichier.\r\n\r\n// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 Police unique pour tout le formulaire \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\r\n// Pour changer de police, modifiez uniquement cette variable.\r\n$police: 'Inter', 'Segoe UI', system-ui, -apple-system, Roboto, 'Helvetica Neue', Arial, sans-serif;\r\n\r\n[_nghost-%COMP%] {\r\n  font-family: $police;\r\n  color: #0f2a4a;\r\n}\r\n\r\n//   Les   champs   et   boutons   n'h\u00E9ritent   pas   la   police   par   d\u00E9faut   :   on   la   force.\r\n[_nghost-%COMP%]   *[_ngcontent-%COMP%]   {\r\n[_ngcontent-%COMP%]   font-family:[_ngcontent-%COMP%]   inherit;\r\n}\r\n\r\n[_nghost-%COMP%]   label,\r\n[_nghost-%COMP%]   .services__titre[_ngcontent-%COMP%]   {\r\n[_ngcontent-%COMP%]   font-size:[_ngcontent-%COMP%]   .85rem;\r\n[_ngcontent-%COMP%]   font-weight:[_ngcontent-%COMP%]   600;\r\n[_ngcontent-%COMP%]   color:[_ngcontent-%COMP%]   #0f2a4a;\r\n}\r\n\r\n[_nghost-%COMP%]   input,\r\n[_nghost-%COMP%]   select,\r\n[_nghost-%COMP%]   textarea[_ngcontent-%COMP%]   {\r\n[_ngcontent-%COMP%]   font-size:[_ngcontent-%COMP%]   .92rem;\r\n[_ngcontent-%COMP%]   font-weight:[_ngcontent-%COMP%]   400;\r\n[_ngcontent-%COMP%]   color:[_ngcontent-%COMP%]   #0f2a4a;\r\n}\r\n\r\n[_nghost-%COMP%]   ::placeholder[_ngcontent-%COMP%]   {\r\n[_ngcontent-%COMP%]   font-family:[_ngcontent-%COMP%]   inherit;\r\n[_ngcontent-%COMP%]   font-size:[_ngcontent-%COMP%]   .9rem;\r\n[_ngcontent-%COMP%]   color:[_ngcontent-%COMP%]   #9aa7b8;\r\n[_ngcontent-%COMP%]   opacity:[_ngcontent-%COMP%]   1;\r\n}\r\n\r\n[_nghost-%COMP%]   .erreur[_ngcontent-%COMP%]   {\r\n[_ngcontent-%COMP%]   font-size:[_ngcontent-%COMP%]   .78rem;\r\n[_ngcontent-%COMP%]   font-weight:[_ngcontent-%COMP%]   500;\r\n}\r\n\r\n[_nghost-%COMP%]   .description[_ngcontent-%COMP%]   {\r\n[_ngcontent-%COMP%]   font-size:[_ngcontent-%COMP%]   .88rem;\r\n[_ngcontent-%COMP%]   color:[_ngcontent-%COMP%]   #6b7a90;\r\n}\r\n\r\n//[_ngcontent-%COMP%]   \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550[_ngcontent-%COMP%]   Grilles[_ngcontent-%COMP%]   \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\r\n.grille--motif[_ngcontent-%COMP%]   {[_ngcontent-%COMP%]   grid-template-columns:[_ngcontent-%COMP%]   2fr[_ngcontent-%COMP%]   1fr;[_ngcontent-%COMP%]   }\r\n.grille--objet[_ngcontent-%COMP%]   {[_ngcontent-%COMP%]   grid-template-columns:[_ngcontent-%COMP%]   2fr[_ngcontent-%COMP%]   1fr;[_ngcontent-%COMP%]   }\r\n\r\n@media[_ngcontent-%COMP%]   (max-width: 720px)[_ngcontent-%COMP%]   {\r\n[_ngcontent-%COMP%]   .grille--motif,\r\n[_ngcontent-%COMP%]   .grille--objet[_ngcontent-%COMP%]   {[_ngcontent-%COMP%]   grid-template-columns:[_ngcontent-%COMP%]   1fr;[_ngcontent-%COMP%]   }\r\n}\r\n\r\n//[_ngcontent-%COMP%]   \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550[_ngcontent-%COMP%]   Sous-titres[_ngcontent-%COMP%]   d'une[_ngcontent-%COMP%]   section[_ngcontent-%COMP%]   \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\r\n.sous-titre[_ngcontent-%COMP%] {\r\n  margin: 24px 0 10px;\r\n  font-size: .75rem;\r\n  font-weight: 700;\r\n  letter-spacing: .08em;\r\n  text-transform: uppercase;\r\n  color: #6b7a90;\r\n}\r\n\r\n.sous-titre[_ngcontent-%COMP%]:first-of-type { margin-top: 4px; }\r\n\r\n//[_ngcontent-%COMP%]   \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550[_ngcontent-%COMP%]   Destinations[_ngcontent-%COMP%]   (ligne compacte)[_ngcontent-%COMP%]   \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\r\n.destinations-layout[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 2fr) minmax(220px, 1fr);\r\n  align-items: start;\r\n  gap: 1.5rem;\r\n}\r\n\r\n.destinations-layout__liste[_ngcontent-%COMP%] { min-width: 0; }\r\n\r\n.destinations[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  max-width: none;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.destination[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: 30px minmax(0, 1fr) auto;\r\n  align-items: end;\r\n  gap: 10px;\r\n}\r\n\r\n.destination__num[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  place-items: center;\r\n  width: 30px;\r\n  height: 30px;\r\n  margin-bottom: 6px;\r\n  border-radius: 50%;\r\n  background: #e0e9fc;\r\n  color: #1d4ed8;\r\n  font-size: .8rem;\r\n  font-weight: 700;\r\n}\r\n\r\n.destination__champ[_ngcontent-%COMP%] { margin: 0; }\r\n\r\n.destination__actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 6px;\r\n  margin-bottom: 2px;\r\n}\r\n\r\n.btn.btn--icone[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  place-items: center;\r\n  width: 38px;\r\n  height: 38px;\r\n  min-height: 0;\r\n  padding: 0;\r\n  border: 1px solid #d5deec;\r\n  border-radius: 10px;\r\n  background: #fff;\r\n  color: #1d4ed8;\r\n  font-size: .95rem;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n\r\n  &[_ngcontent-%COMP%]:hover:not(:disabled) { background: #eef3fd; }\r\n  &[_ngcontent-%COMP%]:disabled { opacity: .35; cursor: not-allowed; }\r\n}\r\n\r\n.btn.btn--icone.btn--danger[_ngcontent-%COMP%] {\r\n  color: #c62828;\r\n  border-color: #f0c4c4;\r\n\r\n  &[_ngcontent-%COMP%]:hover:not(:disabled) { background: #fdeeee; }\r\n}\r\n\r\n@media (max-width: 560px) {\r\n  .destination[_ngcontent-%COMP%] { grid-template-columns: 30px minmax(0, 1fr); }\r\n  .destination__actions[_ngcontent-%COMP%] { grid-column: 2; }\r\n}\r\n\r\n// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 Compteur d'objets \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\r\n.compteur {\r\n  display: inline-grid;\r\n  place-items: center;\r\n  min-width: 24px;\r\n  height: 24px;\r\n  margin-left: 8px;\r\n  padding: 0 7px;\r\n  border-radius: 12px;\r\n  background: #e0e9fc;\r\n  color: #1d4ed8;\r\n  font-size: .78rem;\r\n  font-weight: 700;\r\n  vertical-align: middle;\r\n}\r\n\r\n\r\n\r\n// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 Services : bouton inspir\u00E9 de Uiverse \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\r\n.services {\r\n  margin-top: .35rem;\r\n  padding: 1.15rem 1.2rem;\r\n  border: 1px solid rgb(214 228 248 / 82%);\r\n  border-radius: 16px;\r\n  background: rgb(248 251 255 / 84%);\r\n  box-shadow: 0 12px 28px rgb(11 43 91 / 8%), inset 0 1px 0 rgb(255 255 255 / 88%);\r\n  backdrop-filter: blur(10px) saturate(125%);\r\n}\r\n\r\n.services__titre {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: .8rem;\r\n  margin-bottom: .95rem;\r\n  padding-bottom: .8rem;\r\n  border-bottom: 1px solid rgb(196 213 239 / 72%);\r\n}\r\n\r\n.services__titre-label {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: .55rem;\r\n  color: #15345f;\r\n  font-size: .92rem;\r\n  font-weight: 750;\r\n}\r\n\r\n.services__titre-label i {\r\n  display: grid;\r\n  width: 1.9rem;\r\n  height: 1.9rem;\r\n  place-items: center;\r\n  border: 1px solid #d6e4fb;\r\n  border-radius: .6rem;\r\n  background: linear-gradient(145deg, #f4f8ff, #e8f0ff);\r\n  color: #2859b5;\r\n  font-size: .95rem;\r\n}\r\n\r\n.services__compte {\r\n  flex: none;\r\n  padding: .3rem .6rem;\r\n  border: 1px solid #dce7f8;\r\n  border-radius: 999px;\r\n  background: rgb(255 255 255 / 82%);\r\n  color: #526b91;\r\n  font-size: .72rem;\r\n  font-weight: 700;\r\n  white-space: nowrap;\r\n}\r\n\r\n.services__etat {\r\n  margin: .55rem 0;\r\n  color: #435a73;\r\n  font-size: .88rem;\r\n}\r\n\r\n.services__grille {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));\r\n  gap: .75rem;\r\n}\r\n\r\n.service-choice-btn {\r\n  --%NS%round: .75rem;\r\n  position: relative;\r\n  display: inline-flex;\r\n  width: 100%;\r\n  min-height: 3.75rem;\r\n  align-items: center;\r\n  justify-content: center;\r\n  overflow: hidden;\r\n  margin: 0;\r\n  padding: .85rem 1.2rem;\r\n  border: 0;\r\n  border-radius: var(--%NS%round);\r\n  background: radial-gradient(65.28% 65.28% at 50% 100%, rgb(91 224 255 / 72%) 0%, rgb(91 224 255 / 0%) 100%), linear-gradient(135deg, #2f80ed, #1554b4);\r\n  color: #fff;\r\n  text-align: center;\r\n  cursor: pointer;\r\n  isolation: isolate;\r\n  box-shadow: 0 8px 18px rgb(14 63 135 / 24%);\r\n  transition: transform .25s ease, box-shadow .25s ease, filter .25s ease;\r\n\r\n  &::before,\r\n  &::after { position: absolute; inset: var(--%NS%space); z-index: 0; border-radius: calc(var(--%NS%round) - var(--%NS%space)); content: ''; transition: all .5s ease-in-out; }\r\n  &::before { --%NS%space: 1px; background: linear-gradient(177.95deg, rgb(255 255 255 / 19%) 0%, rgb(255 255 255 / 0%) 100%); }\r\n  &::after { --%NS%space: 2px; background: radial-gradient(65.28% 65.28% at 50% 100%, rgb(91 224 255 / 72%) 0%, rgb(91 224 255 / 0%) 100%), linear-gradient(135deg, #2f80ed, #1554b4); }\r\n  &:hover { filter: brightness(1.08); box-shadow: 0 12px 24px rgb(14 63 135 / 32%); }\r\n  &:active { transform: scale(.97); }\r\n  &:focus-within { outline: 3px solid rgb(63 155 255 / 42%); outline-offset: 3px; }\r\n  &--active { box-shadow: 0 0 0 3px rgb(91 224 255 / 42%), 0 12px 24px rgb(14 63 135 / 32%); filter: saturate(1.15); }\r\n}\r\n\r\n.service-choice-btn__fold { position: absolute; z-index: 1; top: 0; right: 0; display: inline-block; width: 1rem; height: 1rem; border-bottom-left-radius: .5rem; border-top-right-radius: var(--%NS%round); background: radial-gradient(100% 75% at 55%, rgb(91 224 255 / 78%) 0%, rgb(91 224 255 / 0%) 100%); box-shadow: 0 0 3px rgb(0 0 0 / 30%); transition: all .5s ease-in-out; }\r\n.service-choice-btn__fold::after { position: absolute; top: 0; right: 0; width: 150%; height: 150%; transform: rotate(45deg) translateX(0%) translateY(-18px); background: #e8e8e8; content: ''; pointer-events: none; }\r\n.service-choice-btn:hover .service-choice-btn__fold { margin-top: -1rem; margin-right: -1rem; }\r\n.service-choice-btn__points { position: absolute; z-index: 1; inset: 0; overflow: hidden; width: 100%; height: 100%; pointer-events: none; }\r\n.service-choice-btn__point { position: absolute; bottom: -10px; width: 2px; height: 2px; border-radius: 9999px; background: #fff; animation: service-floating-points infinite ease-in-out; pointer-events: none; }\r\n@keyframes service-floating-points { 0% { transform: translateY(0); } 85% { opacity: 0; } 100% { transform: translateY(-55px); opacity: 0; } }\r\n.service-choice-btn__point:nth-child(1) { left: 10%; opacity: 1; animation-duration: 2.35s; animation-delay: .2s; }\r\n.service-choice-btn__point:nth-child(2) { left: 30%; opacity: .7; animation-duration: 2.5s; animation-delay: .5s; }\r\n.service-choice-btn__point:nth-child(3) { left: 25%; opacity: .8; animation-duration: 2.2s; animation-delay: .1s; }\r\n.service-choice-btn__point:nth-child(4) { left: 44%; opacity: .6; animation-duration: 2.05s; }\r\n.service-choice-btn__point:nth-child(5) { left: 50%; opacity: 1; animation-duration: 1.9s; }\r\n.service-choice-btn__point:nth-child(6) { left: 75%; opacity: .5; animation-duration: 1.5s; animation-delay: 1.5s; }\r\n.service-choice-btn__point:nth-child(7) { left: 88%; opacity: .9; animation-duration: 2.2s; animation-delay: .2s; }\r\n.service-choice-btn__point:nth-child(8) { left: 58%; opacity: .8; animation-duration: 2.25s; animation-delay: .2s; }\r\n.service-choice-btn__point:nth-child(9) { left: 98%; opacity: .6; animation-duration: 2.6s; animation-delay: .1s; }\r\n.service-choice-btn__point:nth-child(10) { left: 65%; opacity: 1; animation-duration: 2.5s; animation-delay: .2s; }\r\n.service-choice-btn__inner { position: relative; z-index: 2; display: inline-flex; width: 100%; align-items: center; justify-content: center; color: #fff; font-size: .92rem; font-weight: 650; line-height: 1.4; text-wrap: balance; }\r\n.service-choice-btn__name { overflow-wrap: anywhere; }\r\n.service-choice-btn__radio { position: absolute; top: 50%; left: 50%; z-index: 3; width: 1px; height: 1px; margin: 0; clip-path: inset(50%); opacity: 0; cursor: pointer; }\r\n.champ--erreur .service-choice-btn { box-shadow: 0 0 0 2px rgb(180 35 24 / 28%), 0 8px 18px rgb(14 63 135 / 24%); }\r\n\r\n@media (max-width: 560px) {\r\n  .services { padding: .9rem; }\r\n  .services__titre { align-items: flex-start; }\r\n  .services__titre-label { align-items: flex-start; font-size: .86rem; }\r\n  .services__titre-label i { flex: none; }\r\n  .services__compte { margin-top: .15rem; }\r\n  .services__grille { grid-template-columns: 1fr; }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  .service-choice-btn,\r\n  .service-choice-btn::before,\r\n  .service-choice-btn::after,\r\n  .service-choice-btn__fold { transition: none; }\r\n  .service-choice-btn__point { animation: none; }\r\n  .service-choice-btn:hover { transform: none; }\r\n}\r\n\r\n.page__fond-images {\r\n  position: absolute;\r\n  z-index: 0;\r\n  inset: 0;\r\n  overflow: hidden;\r\n  pointer-events: none;\r\n\r\n  &::after {\r\n    position: absolute;\r\n    inset: 0;\r\n    background: linear-gradient(100deg, rgb(5 36 87 / 28%), rgb(3 57 123 / 12%) 52%, rgb(5 30 70 / 28%));\r\n    content: \"\";\r\n  }\r\n}\r\n\r\n.molecule-network {\r\n  position: absolute;\r\n  inset: 0;\r\n  width: 100%;\r\n  height: 100%;\r\n  opacity: 0.78;\r\n}\r\n\r\n.molecule-network__mesh {\r\n  fill: none;\r\n  stroke: #72caff;\r\n  stroke-width: 1.25;\r\n  stroke-opacity: 0.34;\r\n}\r\n\r\n.molecule-network__nodes {\r\n  fill: #9cecff;\r\n  filter: drop-shadow(0 0 5px rgb(74 206 255 / 82%));\r\n  opacity: 0.78;\r\n}\r\n\r\n.molecule {\r\n  fill: #b7f4ff;\r\n  stroke: #83ddff;\r\n  stroke-linecap: round;\r\n  stroke-width: 1.8;\r\n  filter: drop-shadow(0 0 7px rgb(66 190 255 / 90%));\r\n  opacity: 0.9;\r\n  animation: molecule-drift 19s ease-in-out infinite alternate;\r\n\r\n  circle {\r\n    stroke: #d3f8ff;\r\n    stroke-width: 1.2;\r\n  }\r\n}\r\n\r\n.molecule--one { animation-duration: 24s; }\r\n.molecule--two { animation-duration: 28s; animation-delay: -11s; }\r\n.molecule--three { animation-duration: 22s; animation-delay: -7s; }\r\n.molecule--four { animation-duration: 26s; animation-delay: -15s; }\r\n\r\n.shooting-star {\r\n  position: absolute;\r\n  top: 10%;\r\n  left: -18%;\r\n  width: clamp(130px, 15vw, 210px);\r\n  height: 3px;\r\n  border-radius: 50%;\r\n  background: linear-gradient(90deg, transparent, rgb(116 220 255 / 45%) 55%, #fff);\r\n  box-shadow: 0 0 12px rgb(124 225 255 / 90%);\r\n  opacity: 0;\r\n  transform: rotate(35deg);\r\n  animation: shooting-star-pass 7s linear -1s infinite;\r\n\r\n  &::after {\r\n    position: absolute;\r\n    top: 50%;\r\n    right: -2px;\r\n    width: 7px;\r\n    height: 7px;\r\n    border-radius: 50%;\r\n    background: #fff;\r\n    box-shadow: 0 0 12px 3px rgb(143 231 255 / 100%);\r\n    content: \"\";\r\n    transform: translateY(-50%);\r\n  }\r\n}\r\n\r\n.shooting-star--two {\r\n  top: 28%;\r\n  animation: shooting-star-pass 8s linear -3s infinite;\r\n}\r\n\r\n.shooting-star--three {\r\n  top: 48%;\r\n  animation: shooting-star-pass 7.5s linear -5s infinite;\r\n}\r\n\r\n.shooting-star--four {\r\n  top: 68%;\r\n  animation: shooting-star-pass 9s linear -7s infinite;\r\n}\r\n\r\n@keyframes shooting-star-pass {\r\n  0% {\r\n    opacity: 0;\r\n    transform: translate3d(0, 0, 0) rotate(35deg);\r\n  }\r\n\r\n  10% {\r\n    opacity: 0.95;\r\n  }\r\n\r\n  55% {\r\n    opacity: 0.85;\r\n  }\r\n\r\n  100% {\r\n    opacity: 0;\r\n    transform: translate3d(125vw, 75vh, 0) rotate(35deg);\r\n  }\r\n}\r\n\r\n@keyframes molecule-drift {\r\n  from { translate: -24px 12px; }\r\n  to { translate: 38px -28px; }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  .molecule,\r\n  .shooting-star {\r\n    animation: none;\r\n  }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(DemandeSortiePage, [{
        type: Component,
        args: [{ selector: 'app-demande-sortie', standalone: true, imports: [CommonModule, ReactiveFormsModule], template: "<section class=\"page\">\r\n  <div class=\"page__fond-images\" aria-hidden=\"true\">\r\n    <svg class=\"molecule-network\" viewBox=\"0 0 1440 900\" preserveAspectRatio=\"xMidYMid slice\">\r\n      <g class=\"molecule-network__mesh\">\r\n        <path d=\"M0 180 140 112 264 194 386 108 510 188 630 112 748 194 870 112 992 188 1114 108 1240 186 1360 112 1440 154\" />\r\n        <path d=\"M0 180 82 326 264 194 330 342 510 188 574 336 748 194 812 344 992 188 1050 340 1240 186 1304 332 1440 154\" />\r\n        <path d=\"M82 326 196 452 330 342 444 470 574 336 690 468 812 344 930 476 1050 340 1170 468 1304 332 1400 438 1440 404\" />\r\n        <path d=\"M0 526 82 326 196 452 304 586 444 470 550 600 690 468 798 600 930 476 1040 606 1170 468 1280 596 1400 438 1440 526\" />\r\n        <path d=\"M0 526 118 664 196 452 304 586 356 738 550 600 602 748 798 600 850 752 1040 606 1090 748 1280 596 1330 742 1440 664\" />\r\n        <path d=\"M0 822 118 664 246 828 356 738 482 850 602 748 724 852 850 752 968 850 1090 748 1214 846 1330 742 1440 822\" />\r\n        <path d=\"M82 326 304 586 550 600 798 600 1040 606 1280 596\" />\r\n        <path d=\"M264 194 330 342 444 470 550 600 602 748 724 852M510 188 574 336 690 468 798 600 850 752 968 850\" />\r\n        <path d=\"M992 188 1050 340 1170 468 1280 596 1330 742 1440 822M1240 186 1304 332 1400 438 1330 742\" />\r\n      </g>\r\n      <g class=\"molecule-network__nodes\">\r\n        <circle cx=\"82\" cy=\"326\" r=\"3\" /><circle cx=\"140\" cy=\"112\" r=\"2.5\" />\r\n        <circle cx=\"196\" cy=\"452\" r=\"4\" /><circle cx=\"264\" cy=\"194\" r=\"3.5\" />\r\n        <circle cx=\"330\" cy=\"342\" r=\"3\" /><circle cx=\"356\" cy=\"738\" r=\"3.5\" />\r\n        <circle cx=\"444\" cy=\"470\" r=\"4\" /><circle cx=\"510\" cy=\"188\" r=\"3\" />\r\n        <circle cx=\"550\" cy=\"600\" r=\"3.5\" /><circle cx=\"574\" cy=\"336\" r=\"3\" />\r\n        <circle cx=\"602\" cy=\"748\" r=\"4\" /><circle cx=\"690\" cy=\"468\" r=\"3.5\" />\r\n        <circle cx=\"748\" cy=\"194\" r=\"3\" /><circle cx=\"798\" cy=\"600\" r=\"4\" />\r\n        <circle cx=\"850\" cy=\"752\" r=\"3\" /><circle cx=\"870\" cy=\"112\" r=\"2.5\" />\r\n        <circle cx=\"930\" cy=\"476\" r=\"3.5\" /><circle cx=\"992\" cy=\"188\" r=\"3\" />\r\n        <circle cx=\"1040\" cy=\"606\" r=\"4\" /><circle cx=\"1050\" cy=\"340\" r=\"3\" />\r\n        <circle cx=\"1090\" cy=\"748\" r=\"3.5\" /><circle cx=\"1170\" cy=\"468\" r=\"4\" />\r\n        <circle cx=\"1240\" cy=\"186\" r=\"3\" /><circle cx=\"1280\" cy=\"596\" r=\"3.5\" />\r\n        <circle cx=\"1304\" cy=\"332\" r=\"3\" /><circle cx=\"1330\" cy=\"742\" r=\"4\" />\r\n        <circle cx=\"1400\" cy=\"438\" r=\"3.5\" />\r\n      </g>\r\n      <g class=\"molecule molecule--one\" transform=\"translate(180 278)\">\r\n        <path d=\"M0 0 44-28 91-2 137-34\" />\r\n        <circle cx=\"0\" cy=\"0\" r=\"7\" /><circle cx=\"44\" cy=\"-28\" r=\"4\" />\r\n        <circle cx=\"91\" cy=\"-2\" r=\"6\" /><circle cx=\"137\" cy=\"-34\" r=\"4\" />\r\n        <circle cx=\"91\" cy=\"-2\" r=\"2\" />\r\n      </g>\r\n      <g class=\"molecule molecule--two\" transform=\"translate(1120 270)\">\r\n        <path d=\"M0 0 38 32 84 8 126 42\" />\r\n        <circle cx=\"0\" cy=\"0\" r=\"5\" /><circle cx=\"38\" cy=\"32\" r=\"7\" />\r\n        <circle cx=\"84\" cy=\"8\" r=\"4\" /><circle cx=\"126\" cy=\"42\" r=\"6\" />\r\n      </g>\r\n      <g class=\"molecule molecule--three\" transform=\"translate(460 770)\">\r\n        <path d=\"M0 0 36-36 78-14 112-52\" />\r\n        <circle cx=\"0\" cy=\"0\" r=\"6\" /><circle cx=\"36\" cy=\"-36\" r=\"4\" />\r\n        <circle cx=\"78\" cy=\"-14\" r=\"7\" /><circle cx=\"112\" cy=\"-52\" r=\"4\" />\r\n      </g>\r\n      <g class=\"molecule molecule--four\" transform=\"translate(1280 690)\">\r\n        <path d=\"M0 0 42 24 83-8 126 18\" />\r\n        <circle cx=\"0\" cy=\"0\" r=\"4\" /><circle cx=\"42\" cy=\"24\" r=\"6\" />\r\n        <circle cx=\"83\" cy=\"-8\" r=\"4\" /><circle cx=\"126\" cy=\"18\" r=\"7\" />\r\n      </g>\r\n    </svg>\r\n    <span class=\"shooting-star shooting-star--one\"></span>\r\n    <span class=\"shooting-star shooting-star--two\"></span>\r\n    <span class=\"shooting-star shooting-star--three\"></span>\r\n    <span class=\"shooting-star shooting-star--four\"></span>\r\n  </div>\r\n  <header class=\"page__header\">\r\n    <div class=\"page__titre\">\r\n      <h1>Demande de sortie</h1>\r\n      <p>Organisez votre d\u00E9placement en quelques \u00E9tapes.</p>\r\n    </div>\r\n    <div class=\"page__actions\">\r\n      <button type=\"button\" class=\"btn-historique\" (click)=\"ouvrirHistorique()\">\r\n        <span class=\"icone-historique\" aria-hidden=\"true\">\u25F7</span>\r\n        Historique de mes demandes\r\n      </button>\r\n    </div>\r\n  </header>\r\n\r\n  <div *ngIf=\"messageSucces\" class=\"message-succes\" role=\"status\">\r\n    {{ messageSucces }}\r\n    <button type=\"button\" class=\"btn-nouvelle-demande\" (click)=\"nouvelleDemande()\">\r\n      <span aria-hidden=\"true\">\uFF0B</span> Nouvelle demande\r\n    </button>\r\n    <button type=\"button\" class=\"btn-historique\" (click)=\"ouvrirHistorique()\">\r\n      Historique de mes demandes\r\n    </button>\r\n  </div>\r\n\r\n  <div *ngIf=\"messageErreur\" class=\"message-erreur\" role=\"alert\">\r\n    {{ messageErreur }}\r\n  </div>\r\n\r\n  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 FICHE D\u00C9TAILL\u00C9E \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->\r\n  <section class=\"fiche\" *ngIf=\"modeFiche\">\r\n    <header class=\"fiche__header\">\r\n      <div>\r\n        <h1>R\u00E9capitulatif de votre demande</h1>\r\n        <p>V\u00E9rifiez les informations avant de valider votre demande.</p>\r\n      </div>\r\n      <span class=\"fiche__statut\">\u00C0 valider</span>\r\n    </header>\r\n\r\n    <div class=\"fiche__section\">\r\n      <h2>Personnes concern\u00E9es</h2>\r\n      <div class=\"fiche__grille\">\r\n        <div class=\"fiche__champ\" *ngFor=\"let employe of employes.controls; let i = index\">\r\n          <span>Personne {{ i + 1 }}</span>\r\n          <strong>{{ employe.get('prenom')?.value }} {{ employe.get('nom')?.value }} \u00B7 {{ employe.get('fonction')?.value }}</strong>\r\n        </div>\r\n        <div class=\"fiche__champ\">\r\n          <span>Direction</span>\r\n          <strong>{{ libelleDirection(form.get('direction_id')?.value) }}</strong>\r\n        </div>\r\n        <div class=\"fiche__champ\" *ngIf=\"directionAvecRattachements()\">\r\n          <span>Unit\u00E9 de rattachement</span>\r\n          <strong>{{ libelleRattachement(form.get('rattachement_direction_id')?.value) }}</strong>\r\n        </div>\r\n        <div class=\"fiche__champ\" *ngIf=\"!directionAvecRattachements()\">\r\n          <span>Service</span>\r\n          <strong>{{ libelleService(form.get('service_id')?.value) }}</strong>\r\n        </div>\r\n        <div class=\"fiche__champ\">\r\n          <span>Type de sortie</span>\r\n          <strong>{{ libelleTypeSortie(form.get('type_sortie_id')?.value) }}</strong>\r\n        </div>\r\n        <div class=\"fiche__champ fiche__champ--large\">\r\n          <span>Motif de la sortie</span>\r\n          <strong>{{ form.get('motif')?.value }}</strong>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"fiche__section\">\r\n      <h2>D\u00E9part et retour</h2>\r\n      <div class=\"fiche__grille\">\r\n        <div class=\"fiche__champ\">\r\n          <span>Date de d\u00E9part</span>\r\n          <strong>{{ form.get('date_depart')?.value | date:'dd/MM/yyyy' }}</strong>\r\n        </div>\r\n        <div class=\"fiche__champ\">\r\n          <span>Heure de d\u00E9part</span>\r\n          <strong>{{ form.get('heure_depart')?.value }}</strong>\r\n        </div>\r\n        <div class=\"fiche__champ\">\r\n          <span>Heure de retour</span>\r\n          <strong>{{ form.get('heure_retour')?.value || 'Non pr\u00E9cis\u00E9e' }}</strong>\r\n        </div>\r\n        <div class=\"fiche__champ\">\r\n          <span>Adresse de d\u00E9part</span>\r\n          <strong>{{ libelleAdresseSaisie(form.get('adresse_depart_id')?.value, form.get('adresse_depart')?.value) }}</strong>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"fiche__section\">\r\n      <h2>Itin\u00E9raire</h2>\r\n      <ol class=\"fiche__destinations\">\r\n        <li *ngFor=\"let dest of destinations.controls; let i = index\">\r\n          <span>\u00C9tape {{ i + 1 }}</span>\r\n          <strong>{{ libelleDestinationSaisie(dest) }}</strong>\r\n        </li>\r\n      </ol>\r\n    </div>\r\n\r\n    <div class=\"fiche__section\">\r\n      <h2>Objets transport\u00E9s</h2>\r\n      <p class=\"fiche__vide\" *ngIf=\"objets.length === 0\">\r\n        Aucun objet d\u00E9clar\u00E9 pour cette sortie.\r\n      </p>\r\n      <div class=\"fiche__table-conteneur\" *ngIf=\"objets.length > 0\">\r\n        <table class=\"fiche__table\">\r\n          <thead>\r\n            <tr><th>D\u00E9signation</th><th>Quantit\u00E9</th><th>Description</th></tr>\r\n          </thead>\r\n          <tbody>\r\n            <tr *ngFor=\"let obj of objets.controls\">\r\n              <td>{{ obj.get('designation')?.value }}</td>\r\n              <td>{{ obj.get('quantite')?.value }}</td>\r\n              <td>{{ obj.get('description')?.value || '\u2014' }}</td>\r\n            </tr>\r\n          </tbody>\r\n        </table>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"fiche__section\" *ngIf=\"form.get('commentaire')?.value\">\r\n      <h2>Commentaire</h2>\r\n      <p>{{ form.get('commentaire')?.value }}</p>\r\n    </div>\r\n\r\n    <footer class=\"fiche__actions\">\r\n      <button type=\"button\" class=\"btn btn--neutre\" (click)=\"modifierDemande()\">Modifier</button>\r\n      <button type=\"button\" class=\"btn btn--primaire\" [disabled]=\"envoiEnCours\" (click)=\"validerDemande()\">\r\n        {{ envoiEnCours ? 'Envoi en cours...' : 'Envoyer la demande' }}\r\n      </button>\r\n    </footer>\r\n  </section>\r\n\r\n  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 FORMULAIRE \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->\r\n  <form class=\"card\" *ngIf=\"!modeFiche\" [formGroup]=\"form\" (ngSubmit)=\"afficherFiche()\" novalidate>\r\n\r\n    <!-- Direction et personnes concern\u00E9es -->\r\n    <section class=\"etape\">\r\n      <h2 class=\"card__titre\">Direction et personnes concern\u00E9es</h2>\r\n\r\n      <div class=\"grille\">\r\n        <div class=\"champ\" [class.champ--erreur]=\"invalide('direction_id')\">\r\n          <label for=\"direction-search\">Direction</label>\r\n          <div class=\"direction-picker\">\r\n            <input type=\"hidden\" formControlName=\"direction_id\">\r\n            <input\r\n              #directionInput\r\n              id=\"direction-search\"\r\n              type=\"search\"\r\n              role=\"combobox\"\r\n              aria-autocomplete=\"list\"\r\n              aria-controls=\"direction-options\"\r\n              [attr.aria-expanded]=\"directionsOuvertes\"\r\n              [attr.aria-activedescendant]=\"directionActiveId\"\r\n              [attr.aria-invalid]=\"invalide('direction_id')\"\r\n              [value]=\"directionRecherche || libelleDirectionBrut(form.get('direction_id')?.value)\"\r\n              placeholder=\"Rechercher ou s\u00E9lectionner une direction\"\r\n              autocomplete=\"off\"\r\n              (focus)=\"ouvrirListeDirections(directionInput)\"\r\n              (input)=\"rechercherDirection($event)\"\r\n              (keydown)=\"gererClavierDirections($event)\"\r\n              (blur)=\"fermerListeDirections()\"\r\n            >\r\n            <div id=\"direction-options\" class=\"direction-picker__options\" role=\"listbox\" *ngIf=\"directionsOuvertes\">\r\n              <p class=\"direction-picker__state\" *ngIf=\"chargementDirections\">Chargement des directions\u2026</p>\r\n              <button\r\n                type=\"button\"\r\n                class=\"direction-picker__option\"\r\n                [id]=\"'direction-option-' + d.id\"\r\n                role=\"option\"\r\n                *ngFor=\"let d of directionsFiltrees\"\r\n                [class.direction-picker__option--selected]=\"d.id === form.get('direction_id')?.value\"\r\n                [class.direction-picker__option--active]=\"directionsFiltrees[directionActiveIndex]?.id === d.id\"\r\n                [attr.aria-selected]=\"d.id === form.get('direction_id')?.value\"\r\n                (mousedown)=\"$event.preventDefault()\"\r\n                (click)=\"choisirDirection(d)\"\r\n              >\r\n                <span>{{ d.libelle }}</span>\r\n              </button>\r\n              <p class=\"direction-picker__state\" *ngIf=\"!chargementDirections && directionsFiltrees.length === 0\">\r\n                Aucune direction ne correspond \u00E0 cette recherche.\r\n              </p>\r\n            </div>\r\n          </div>\r\n          <small class=\"erreur\" *ngIf=\"invalide('direction_id')\">Choisissez une direction.</small>\r\n        </div>\r\n\r\n        <div class=\"champ\" [class.champ--erreur]=\"invalide('type_sortie_id')\">\r\n          <label for=\"type_sortie_id\">Type de sortie</label>\r\n          <select id=\"type_sortie_id\" formControlName=\"type_sortie_id\">\r\n            <option [ngValue]=\"null\">S\u00E9lectionner un type</option>\r\n            <option *ngFor=\"let t of typesSortie\" [ngValue]=\"t.id\">{{ t.label }}</option>\r\n          </select>\r\n          <small class=\"erreur\" *ngIf=\"invalide('type_sortie_id')\">Choisissez un type de sortie.</small>\r\n        </div>\r\n      </div>\r\n\r\n      @if (form.get('direction_id')?.value && directionAvecRattachements()) {\r\n      }\r\n\r\n      @if (form.get('direction_id')?.value) {\r\n        <div class=\"champ services\" [class.champ--erreur]=\"invalide(directionAvecRattachements() ? 'rattachement_direction_id' : 'service_id')\">\r\n          <span class=\"services__titre\" id=\"services_label\">\r\n            <span class=\"services__titre-label\"><i class=\"bi bi-diagram-3\" aria-hidden=\"true\"></i> {{ directionAvecRattachements() ? 'Unit\u00E9s de rattachement' : 'Services' }} de {{ libelleDirectionBrut(form.get('direction_id')?.value) }}</span>\r\n            @if ((!chargementServices || directionAvecRattachements()) && optionsRessource.length > 0) {\r\n              <span class=\"services__compte\">{{ optionsRessource.length }} {{ directionAvecRattachements() ? 'unit\u00E9(s)' : 'service(s)' }}</span>\r\n            }\r\n          </span>\r\n\r\n          @if (chargementServices && !directionAvecRattachements()) {\r\n            <p class=\"services__etat\">Chargement des services\u2026</p>\r\n          }\r\n          @if (erreurChargementServices && !directionAvecRattachements()) {\r\n            <p class=\"services__etat erreur\" role=\"alert\">{{ erreurChargementServices }}</p>\r\n          }\r\n          @if ((!chargementServices || directionAvecRattachements()) && !erreurChargementServices && optionsRessource.length === 0) {\r\n            <p class=\"services__etat\">{{ directionAvecRattachements() ? 'Aucune unit\u00E9 de rattachement disponible pour cette direction.' : 'Aucun service actif pour cette direction. Vous pouvez continuer sans service.' }}</p>\r\n          }\r\n\r\n          @if ((!chargementServices || directionAvecRattachements()) && !erreurChargementServices && optionsRessource.length > 0) {\r\n            <div class=\"services__grille\" role=\"radiogroup\" aria-labelledby=\"services_label\" [attr.aria-required]=\"optionsRessource.length > 0 ? 'true' : null\">\r\n              @for (ressource of optionsRessource; track ressource.id) {\r\n                <label class=\"service-choice-btn service-choice-btn--neutral\"\r\n                       [class.service-choice-btn--active]=\"ressourceSelectionnee(ressource.id)\">\r\n                  <span class=\"service-choice-btn__fold\" aria-hidden=\"true\"></span>\r\n                  <input class=\"service-choice-btn__radio\"\r\n                         type=\"radio\"\r\n                         [formControlName]=\"directionAvecRattachements() ? 'rattachement_direction_id' : 'service_id'\"\r\n                         [value]=\"ressource.id\"\r\n                         [attr.aria-label]=\"ressource.libelle\">\r\n                  <span class=\"service-choice-btn__inner\">\r\n                    <span class=\"service-choice-btn__name\">{{ ressource.libelle }}</span>\r\n                  </span>\r\n                </label>\r\n              }\r\n            </div>\r\n          }\r\n\r\n          @if (invalide(directionAvecRattachements() ? 'rattachement_direction_id' : 'service_id')) {\r\n            <small class=\"erreur\">{{ directionAvecRattachements() ? 'Choisissez une unit\u00E9 de rattachement.' : 'Choisissez un service de cette direction.' }}</small>\r\n          }\r\n        </div>\r\n      }\r\n\r\n      <div class=\"champ\" [class.champ--erreur]=\"invalide('motif')\">\r\n          <label for=\"motif\">Motif de la sortie</label>\r\n          <input id=\"motif\" type=\"text\" formControlName=\"motif\" placeholder=\"Saisir le motif de la sortie\">\r\n          <small class=\"erreur\" *ngIf=\"invalide('motif')\">Le motif est obligatoire.</small>\r\n      </div>\r\n\r\n      <div formArrayName=\"employes\">\r\n        <h3 class=\"sous-titre\">Personnes transport\u00E9es</h3>\r\n        <div class=\"bloc-dynamique\" *ngFor=\"let personne of employes.controls; let i = index\" [formGroupName]=\"i\">\r\n          <div class=\"grille grille--3\">\r\n            <div class=\"champ\" [class.champ--erreur]=\"invalideItem(personne, 'nom')\">\r\n              <label [for]=\"'employe-nom-' + i\">Nom</label>\r\n              <input [id]=\"'employe-nom-' + i\" formControlName=\"nom\" maxlength=\"255\" placeholder=\"Nom\">\r\n              <small class=\"erreur\" *ngIf=\"invalideItem(personne, 'nom')\">Le nom est obligatoire.</small>\r\n            </div>\r\n            <div class=\"champ\" [class.champ--erreur]=\"invalideItem(personne, 'prenom')\">\r\n              <label [for]=\"'employe-prenom-' + i\">Pr\u00E9nom</label>\r\n              <input [id]=\"'employe-prenom-' + i\" formControlName=\"prenom\" maxlength=\"255\" placeholder=\"Pr\u00E9nom\">\r\n              <small class=\"erreur\" *ngIf=\"invalideItem(personne, 'prenom')\">Le pr\u00E9nom est obligatoire.</small>\r\n            </div>\r\n            <div class=\"champ\">\r\n              <label [for]=\"'employe-fonction-' + i\">Fonction</label>\r\n              <input [id]=\"'employe-fonction-' + i\" formControlName=\"fonction\" maxlength=\"255\" placeholder=\"Fonction\">\r\n            </div>\r\n          </div>\r\n          <button type=\"button\" class=\"btn btn--retirer\" (click)=\"supprimerEmploye(i)\" [disabled]=\"employes.length === 1\">Retirer cette personne</button>\r\n        </div>\r\n        <button type=\"button\" class=\"btn btn--ajout\" (click)=\"ajouterEmploye()\">+ Ajouter une personne</button>\r\n      </div>\r\n    </section>\r\n\r\n    <!-- D\u00E9part et retour -->\r\n    <section class=\"etape\">\r\n      <h2 class=\"card__titre\">D\u00E9part, destinations et retour</h2>\r\n\r\n      <h3 class=\"sous-titre\">D\u00E9part</h3>\r\n      <div class=\"grille grille--depart\">\r\n        <div class=\"champ\" [class.champ--erreur]=\"invalide('adresse_depart') || invalide('adresse_depart_id')\">\r\n          <label for=\"adresse_depart_search\">Adresse de d\u00E9part</label>\r\n          <input id=\"adresse_depart_search\" type=\"text\" list=\"adresses-reference\" formControlName=\"adresse_depart\"\r\n                 (input)=\"saisirAdresseDepart($event)\"\r\n                 placeholder=\"Saisir une adresse ou choisir une suggestion\" autocomplete=\"off\">\r\n          <input type=\"hidden\" formControlName=\"adresse_depart_id\">\r\n          <small class=\"erreur\" *ngIf=\"invalide('adresse_depart')\">Saisissez l'adresse de d\u00E9part.</small>\r\n          <small class=\"erreur\" *ngIf=\"invalide('adresse_depart_id')\">\r\n            Choisissez une adresse de d\u00E9part dans les suggestions.\r\n          </small>\r\n        </div>\r\n\r\n        <div class=\"champ\" [class.champ--erreur]=\"invalide('date_depart')\">\r\n          <label for=\"date_depart\">Date de d\u00E9part</label>\r\n          <input id=\"date_depart\" type=\"date\" formControlName=\"date_depart\" [min]=\"aujourdhui\">\r\n          <small class=\"erreur\" *ngIf=\"invalide('date_depart') && form.get('date_depart')?.hasError('required')\">\r\n            La date est obligatoire.\r\n          </small>\r\n          <small class=\"erreur\" *ngIf=\"invalide('date_depart') && form.get('date_depart')?.hasError('datePassee')\">\r\n            La date ne peut pas \u00EAtre pass\u00E9e.\r\n          </small>\r\n        </div>\r\n\r\n        <div class=\"champ\" [class.champ--erreur]=\"invalide('heure_depart')\">\r\n          <label for=\"heure_depart\">Heure de d\u00E9part</label>\r\n          <input id=\"heure_depart\" type=\"time\" formControlName=\"heure_depart\">\r\n          <small class=\"erreur\" *ngIf=\"invalide('heure_depart')\">L'heure est obligatoire.</small>\r\n        </div>\r\n\r\n      </div>\r\n\r\n      <div class=\"destinations-layout\">\r\n        <div class=\"destinations-layout__liste\">\r\n          <div formArrayName=\"destinations\" class=\"destinations\">\r\n            <div class=\"destination\" *ngFor=\"let dest of destinations.controls; let i = index\" [formGroupName]=\"i\">\r\n              <span class=\"destination__num\" aria-hidden=\"true\">{{ i + 1 }}</span>\r\n\r\n              <div class=\"champ destination__champ\"\r\n                   [class.champ--erreur]=\"invalideItem(dest, 'adresse')\">\r\n                <label [for]=\"'destination-' + i\">Destination {{ i + 1 }}</label>\r\n                <input [id]=\"'destination-' + i\" type=\"text\" list=\"adresses-reference\"\r\n                       formControlName=\"adresse\" (input)=\"saisirDestination($event, dest)\"\r\n                       placeholder=\"Saisir une destination ou choisir une suggestion\" autocomplete=\"off\">\r\n                <input type=\"hidden\" formControlName=\"entite_geographique_id\">\r\n                <small class=\"erreur\" *ngIf=\"invalideItem(dest, 'adresse')\">\r\n                  Saisissez une destination.\r\n                </small>\r\n              </div>\r\n\r\n              <div class=\"destination__actions\">\r\n                <button type=\"button\" class=\"btn btn--icone\" (click)=\"deplacerDestination(i, -1)\"\r\n                        [disabled]=\"i === 0\" [attr.aria-label]=\"'Monter la destination ' + (i + 1)\" title=\"Monter\">\u2191</button>\r\n                <button type=\"button\" class=\"btn btn--icone\" (click)=\"deplacerDestination(i, 1)\"\r\n                        [disabled]=\"i === destinations.length - 1\" [attr.aria-label]=\"'Descendre la destination ' + (i + 1)\" title=\"Descendre\">\u2193</button>\r\n                <button type=\"button\" class=\"btn btn--icone btn--danger\" (click)=\"supprimerDestination(i)\"\r\n                        [disabled]=\"destinations.length === 1\"\r\n                        [attr.aria-label]=\"'Supprimer la destination ' + (i + 1)\" title=\"Supprimer\">\u2715</button>\r\n              </div>\r\n            </div>\r\n          </div>\r\n\r\n          <button type=\"button\" class=\"btn btn--ajout\" (click)=\"ajouterDestination()\">\r\n            + Ajouter une destination\r\n          </button>\r\n        </div>\r\n\r\n        <div class=\"champ champ--retour\" [class.champ--erreur]=\"form.errors?.['retourAvantDepart']\">\r\n          <label for=\"heure_retour\">Heure de retour</label>\r\n          <input id=\"heure_retour\" type=\"time\" formControlName=\"heure_retour\">\r\n          <small class=\"erreur\" *ngIf=\"form.errors?.['retourAvantDepart']\">\r\n            L'heure de retour doit \u00EAtre apr\u00E8s le d\u00E9part.\r\n          </small>\r\n        </div>\r\n      </div>\r\n    </section>\r\n\r\n    <datalist id=\"adresses-reference\">\r\n      <option *ngFor=\"let adresse of adresses\" [value]=\"adresse.libelle\"></option>\r\n    </datalist>\r\n\r\n    <!-- Objets transport\u00E9s -->\r\n    <section class=\"etape\">\r\n      <h2 class=\"card__titre\">Objets transport\u00E9s <span class=\"compteur\" *ngIf=\"objets.length\">{{ objets.length }}</span></h2>\r\n      <p class=\"vide\" *ngIf=\"objets.length === 0\">Aucun objet ajout\u00E9.</p>\r\n\r\n      <div formArrayName=\"objets\">\r\n        <div class=\"bloc-dynamique\" *ngFor=\"let obj of objets.controls; let i = index\" [formGroupName]=\"i\">\r\n          <div class=\"grille grille--objet\">\r\n            <div class=\"champ\" [class.champ--erreur]=\"invalideItem(obj, 'designation')\">\r\n              <label [for]=\"'obj-designation-' + i\">D\u00E9signation</label>\r\n              <input [id]=\"'obj-designation-' + i\" formControlName=\"designation\" maxlength=\"255\"\r\n                     placeholder=\"Saisir la d\u00E9signation\">\r\n              <small class=\"erreur\" *ngIf=\"invalideItem(obj, 'designation') && obj.get('designation')?.hasError('required')\">\r\n                La d\u00E9signation est obligatoire.\r\n              </small>\r\n              <small class=\"erreur\" *ngIf=\"invalideItem(obj, 'designation') && obj.get('designation')?.hasError('maxlength')\">\r\n                La d\u00E9signation ne peut pas d\u00E9passer 255 caract\u00E8res.\r\n              </small>\r\n            </div>\r\n\r\n            <div class=\"champ\" [class.champ--erreur]=\"invalideItem(obj, 'quantite')\">\r\n              <label [for]=\"'obj-quantite-' + i\">Quantit\u00E9</label>\r\n              <input [id]=\"'obj-quantite-' + i\" type=\"number\" min=\"1\" step=\"1\"\r\n                     formControlName=\"quantite\" placeholder=\"1\">\r\n              <small class=\"erreur\" *ngIf=\"invalideItem(obj, 'quantite')\">\r\n                La quantit\u00E9 doit \u00EAtre un entier sup\u00E9rieur ou \u00E9gal \u00E0 1.\r\n              </small>\r\n            </div>\r\n          </div>\r\n\r\n          <div class=\"champ\">\r\n            <label [for]=\"'obj-description-' + i\">Description</label>\r\n            <input [id]=\"'obj-description-' + i\" formControlName=\"description\"\r\n                   placeholder=\"Poids, dimensions, pr\u00E9cautions\u2026\">\r\n          </div>\r\n\r\n          <button type=\"button\" class=\"btn btn--retirer\" (click)=\"supprimerObjet(i)\">\r\n            Supprimer cet objet\r\n          </button>\r\n        </div>\r\n      </div>\r\n\r\n      <button type=\"button\" class=\"btn btn--ajout\" (click)=\"ajouterObjet()\">+ Ajouter un objet</button>\r\n    </section>\r\n\r\n    <!-- Commentaire + validation -->\r\n    <section class=\"etape\">\r\n      <h2 class=\"card__titre\">Informations compl\u00E9mentaires</h2>\r\n\r\n      <div class=\"champ\">\r\n        <label for=\"commentaire\">Commentaire</label>\r\n        <textarea id=\"commentaire\" rows=\"3\" formControlName=\"commentaire\"\r\n                  placeholder=\"Pr\u00E9cisions utiles\u2026\"></textarea>\r\n      </div>\r\n\r\n      <div class=\"actions\">\r\n        <button type=\"button\" class=\"btn btn--neutre\" (click)=\"annuler()\">Annuler</button>\r\n        <button type=\"submit\" class=\"btn btn--primaire\">V\u00E9rifier ma demande</button>\r\n      </div>\r\n    </section>\r\n  </form>\r\n</section>\r\n", styles: ["$turquoise: #2563eb;\r\n$turquoise-fonce: #1d4ed8;\r\n$bleu-ciel: #e8f0ff;\r\n$titre: #123052;\r\n$texte: #34465b;\r\n$secondaire: #718096;\r\n$bordure: #d7e2eb;\r\n$fond: #f8fafc;\r\n$erreur: #c62828;\r\n\r\n:host {\r\n  position: relative;\r\n  isolation: isolate;\r\n  display: block;\r\n  box-sizing: border-box;\r\n  width: calc(100vw - 260px);\r\n  min-height: 100vh;\r\n  margin: -2rem 0;\r\n  margin-left: calc(130px - 50vw + 50%);\r\n  padding: 2rem 1.5rem;\r\n  overflow: hidden;\r\n  background:\r\n    radial-gradient(ellipse at 75% 20%, rgb(0 153 255 / 30%), transparent 45%),\r\n    radial-gradient(ellipse at 14% 82%, rgb(17 94 190 / 30%), transparent 42%),\r\n    linear-gradient(135deg, #073b82 0%, #06428f 48%, #052b68 100%);\r\n  color: $texte;\r\n  font-family: \"Segoe UI\", Arial, sans-serif;\r\n}\r\n\r\n* {\r\n  box-sizing: border-box;\r\n}\r\n\r\n.page {\r\n  width: 100%;\r\n  max-width: 1150px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.page > :not(.page__fond-images) {\r\n  position: relative;\r\n  z-index: 1;\r\n}\r\n\r\n.page__header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 1rem;\r\n  margin-bottom: 1.75rem;\r\n\r\n  h1 {\r\n    width: fit-content;\r\n    margin: 0;\r\n    color: #fff;\r\n    font-size: clamp(1.9rem, 3.5vw, 2.65rem);\r\n    font-weight: 800;\r\n    letter-spacing: -0.055em;\r\n    line-height: 1.12;\r\n    text-shadow: 0 2px 18px rgb(0 0 0 / 25%);\r\n  }\r\n\r\n  p {\r\n    margin: 0;\r\n    color: rgb(239 246 255 / 86%);\r\n    font-size: 0.98rem;\r\n  }\r\n}\r\n\r\n.page__titre p {\r\n  margin: 0.55rem 0 0;\r\n  color: rgb(239 246 255 / 86%);\r\n  font-size: 0.98rem;\r\n}\r\n\r\n.page__actions {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 0.75rem;\r\n}\r\n\r\n.btn-nouvelle-demande {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  padding: 13px 18px;\r\n  border: 1px solid #1d4ed8;\r\n  border-radius: 14px;\r\n  background: linear-gradient(110deg, #3478f6, #2453dc);\r\n  color: #fff;\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\r\n\r\n.btn-nouvelle-demande:hover {\r\n  background: linear-gradient(110deg, #2563eb, #1d4ed8);\r\n}\r\n\r\n.btn-historique {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  padding: 13px 18px;\r\n  border: 1px solid #1d4ed8;\r\n  border-radius: 14px;\r\n  background: linear-gradient(110deg, #3478f6, #2453dc);\r\n  color: white;\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n  transition: background 0.2s ease;\r\n}\r\n\r\n.btn-historique:hover {\r\n  background: linear-gradient(110deg, #2563eb, #1d4ed8);\r\n}\r\n\r\n.icone-historique {\r\n  font-size: 22px;\r\n}\r\n\r\n.req {\r\n  color: $erreur;\r\n}\r\n\r\n.card {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 1.25rem;\r\n  border: 0;\r\n  background: transparent;\r\n  box-shadow: none;\r\n}\r\n\r\n.etape {\r\n  padding: 1.75rem;\r\n  border: 1px solid rgb(255 255 255 / 72%);\r\n  border-radius: 16px;\r\n  background: rgb(255 255 255 / 72%);\r\n  -webkit-backdrop-filter: blur(10px) saturate(125%);\r\n  backdrop-filter: blur(10px) saturate(125%);\r\n  color: #17324f;\r\n  box-shadow: 0 12px 32px rgb(5 20 46 / 14%);\r\n  transition: box-shadow 0.2s ease;\r\n\r\n  &:focus-within {\r\n    box-shadow: 0 12px 30px rgb(35 72 135 / 9%);\r\n  }\r\n}\r\n\r\n.card__titre {\r\n  margin: 0 0 1.4rem;\r\n  padding-bottom: 0.85rem;\r\n  border-bottom: 1px solid #e9eff5;\r\n  color: $titre;\r\n  font-size: 1.25rem;\r\n  font-weight: 700;\r\n}\r\n\r\n.description {\r\n  margin: -0.65rem 0 1.2rem;\r\n  color: #435a73;\r\n  font-size: 0.92rem;\r\n  line-height: 1.6;\r\n}\r\n\r\n.grille {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 0.25rem 1.5rem;\r\n}\r\n\r\n.grille--depart {\r\n  grid-template-columns: 1.5fr 1fr 1fr 1fr;\r\n}\r\n\r\n.grille--3 {\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n}\r\n\r\n.grille--2 {\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n}\r\n\r\n.champ {\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-width: 0;\r\n  margin-bottom: 1.15rem;\r\n\r\n  label {\r\n    margin-bottom: 0.55rem;\r\n    color: $titre;\r\n    font-size: 0.94rem;\r\n    font-weight: 600;\r\n  }\r\n\r\n  label, .services__titre {\r\n    letter-spacing: 0.005em;\r\n  }\r\n\r\n  input,\r\n  select,\r\n  textarea {\r\n    width: 100%;\r\n    min-height: 3rem;\r\n    padding: 0.75rem 0.9rem;\r\n    border: 1px solid #cbd5e1;\r\n    border-radius: 10px;\r\n    background: #fff;\r\n    color: $texte;\r\n    font-family: inherit;\r\n    font-size: 0.95rem;\r\n    transition: border-color 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease;\r\n\r\n    &:hover:not(:focus):not(:disabled) {\r\n      border-color: #94a3b8;\r\n    }\r\n\r\n    &::placeholder {\r\n      color: #98a5b4;\r\n    }\r\n\r\n    &:focus {\r\n      outline: none;\r\n      border-color: #315fbd;\r\n      background: #fff;\r\n      box-shadow: 0 0 0 3px rgb(49 95 189 / 14%);\r\n    }\r\n  }\r\n\r\n  textarea {\r\n    min-height: 6rem;\r\n    resize: vertical;\r\n  }\r\n\r\n  &--erreur {\r\n    input,\r\n    select,\r\n    textarea {\r\n      border-color: $erreur;\r\n      background: #fffafa;\r\n\r\n      &:focus {\r\n        box-shadow: 0 0 0 3px rgb(198 40 40 / 12%);\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n.direction-picker {\r\n  position: relative;\r\n}\r\n\r\n.direction-picker input[type='hidden'] {\r\n  display: none;\r\n}\r\n\r\n.direction-picker__options {\r\n  position: absolute;\r\n  z-index: 20;\r\n  top: calc(100% + 0.35rem);\r\n  right: 0;\r\n  left: 0;\r\n  max-height: 16rem;\r\n  overflow-y: auto;\r\n  padding: 0.35rem;\r\n  border: 1px solid #cbd5e1;\r\n  border-radius: 10px;\r\n  background: #fff;\r\n  box-shadow: 0 12px 28px rgb(15 35 65 / 14%);\r\n}\r\n\r\n.direction-picker__option {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 0.75rem;\r\n  width: 100%;\r\n  padding: 0.7rem 0.75rem;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  background: transparent;\r\n  color: $texte;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n\r\n  code {\r\n    flex: none;\r\n    padding: 0.15rem 0.4rem;\r\n    border-radius: 5px;\r\n    background: #f1f5f9;\r\n    color: #52647b;\r\n    font-size: 0.78rem;\r\n  }\r\n\r\n  &:hover,\r\n  &:focus-visible,\r\n  &--active {\r\n    outline: none;\r\n    background: #f0f5ff;\r\n    color: #173b73;\r\n  }\r\n\r\n  &--selected {\r\n    background: #eaf1ff;\r\n    color: #173b73;\r\n    font-weight: 650;\r\n  }\r\n}\r\n\r\n.direction-picker__state {\r\n  margin: 0;\r\n  padding: 0.75rem;\r\n  color: #435a73;\r\n  font-size: 0.9rem;\r\n}\r\n\r\n.services {\r\n  padding: 1rem 1.1rem;\r\n  border: 1px solid #dbe4f0;\r\n  border-radius: 12px;\r\n  background: #fbfcfe;\r\n}\r\n\r\n.services__titre {\r\n  display: block;\r\n  margin-bottom: 0.75rem;\r\n  color: $titre;\r\n  font-weight: 650;\r\n}\r\n\r\n.services__etat {\r\n  margin: 0.5rem 0;\r\n  color: #435a73;\r\n  font-size: 0.9rem;\r\n}\r\n\r\n.services__grille {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));\r\n  gap: 0.7rem;\r\n}\r\n\r\n.service-carte {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 0.7rem;\r\n  min-height: 3.25rem;\r\n  padding: 0.7rem 0.85rem;\r\n  border: 1px solid #d5deeb;\r\n  border-radius: 9px;\r\n  background: #fff;\r\n  color: $texte;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n  transition: border-color 0.18s ease, background-color 0.18s ease, box-shadow 0.18s ease;\r\n\r\n  &:hover {\r\n    border-color: #8da9dc;\r\n    background: #f8faff;\r\n  }\r\n\r\n  &:focus-visible {\r\n    outline: 3px solid rgb(49 95 189 / 18%);\r\n    outline-offset: 2px;\r\n  }\r\n\r\n  &--active {\r\n    border-color: #315fbd;\r\n    background: #f0f5ff;\r\n    box-shadow: inset 0 0 0 1px #315fbd;\r\n    color: #173b73;\r\n  }\r\n}\r\n\r\n.service-carte__sigle {\r\n  display: grid;\r\n  flex: none;\r\n  min-width: 2.2rem;\r\n  min-height: 2.2rem;\r\n  place-items: center;\r\n  border: 1px solid #d7e3f7;\r\n  border-radius: 7px;\r\n  background: #f0f5ff;\r\n  color: #315fbd;\r\n  font-size: 0.78rem;\r\n}\r\n\r\n.erreur {\r\n  margin-top: 0.4rem;\r\n  color: $erreur;\r\n  font-size: 0.84rem;\r\n  line-height: 1.4;\r\n}\r\n\r\n.ligne-dynamique {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr) auto;\r\n  align-items: start;\r\n  gap: 1rem;\r\n}\r\n\r\n.bloc-dynamique {\r\n  margin-bottom: 1rem;\r\n  padding: 1rem;\r\n  border: 1px solid #d8e1ed;\r\n  border-radius: 12px;\r\n  background: #fcfdff;\r\n  box-shadow: inset 0 1px 2px rgb(23 38 56 / 2%);\r\n}\r\n\r\n.vide {\r\n  margin: 0 0 1rem;\r\n  padding: 1.4rem;\r\n  border: 1px dashed #b9c7d8;\r\n  border-radius: 10px;\r\n  background: #fcfdff;\r\n  color: $secondaire;\r\n  text-align: center;\r\n}\r\n\r\n.btn {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  align-self: flex-start;\r\n  min-height: 2.8rem;\r\n  padding: 0.7rem 1.1rem;\r\n  border: 1px solid transparent;\r\n  border-radius: 8px;\r\n  font-family: inherit;\r\n  font-size: 0.94rem;\r\n  font-weight: 600;\r\n  cursor: pointer;\r\n  transition: background 0.2s, border-color 0.2s;\r\n\r\n  &:focus-visible {\r\n    outline: 3px solid rgb(21 156 154 / 25%);\r\n    outline-offset: 2px;\r\n  }\r\n\r\n  &:disabled {\r\n    cursor: not-allowed;\r\n    opacity: 0.6;\r\n  }\r\n}\r\n\r\n.btn--ajout {\r\n  border-color: $turquoise;\r\n  background: #fff;\r\n  color: $turquoise-fonce;\r\n\r\n  &:hover {\r\n    background: $bleu-ciel;\r\n  }\r\n}\r\n\r\n.btn--retirer {\r\n  margin-top: 1.6rem;\r\n  border-color: #f0caca;\r\n  background: #fff;\r\n  color: $erreur;\r\n\r\n  &:hover {\r\n    background: #fff3f3;\r\n  }\r\n}\r\n\r\n.btn--neutre {\r\n  border-color: $bordure;\r\n  background: #fff;\r\n  color: $texte;\r\n\r\n  &:hover {\r\n    background: $fond;\r\n  }\r\n}\r\n\r\n.btn--primaire {\r\n  min-width: 210px;\r\n  border-radius: 14px;\r\n  background: linear-gradient(110deg, #3478f6, #2453dc);\r\n  color: #fff;\r\n\r\n  &:hover:not(:disabled) {\r\n    background: linear-gradient(110deg, #2563eb, #1d4ed8);\r\n  }\r\n}\r\n\r\n.actions {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 1rem;\r\n  padding-top: 1.25rem;\r\n  border-top: 1px solid #dce5ef;\r\n}\r\n\r\n@media (max-width: 850px) {\r\n  :host {\r\n    padding: 1.25rem 1rem;\r\n  }\r\n\r\n  .destinations-layout {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .grille--depart,\r\n  .grille--3 {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  }\r\n}\r\n\r\n@media (max-width: 600px) {\r\n  .etape {\r\n    padding: 1.1rem;\r\n  }\r\n\r\n  .grille,\r\n  .grille--depart,\r\n  .grille--3,\r\n  .grille--2 {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .ligne-dynamique {\r\n    grid-template-columns: 1fr;\r\n    gap: 0;\r\n  }\r\n\r\n  .btn--retirer {\r\n    margin-top: 0;\r\n    margin-bottom: 1rem;\r\n  }\r\n\r\n  .actions {\r\n    flex-direction: column-reverse;\r\n\r\n    .btn {\r\n      width: 100%;\r\n    }\r\n  }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  *,\r\n  *::before,\r\n  *::after {\r\n    transition: none !important;\r\n  }\r\n\r\n}\r\n.message-succes {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 0.75rem;\r\n  padding: 12px 16px;\r\n  margin-bottom: 16px;\r\n  color: #166534;\r\n  background: #dcfce7;\r\n  border-radius: 8px;\r\n}\r\n\r\n.message-erreur {\r\n  padding: 12px 16px;\r\n  margin-bottom: 16px;\r\n  color: #991b1b;\r\n  background: #fee2e2;\r\n  border-radius: 8px;\r\n}\r\n\r\n.fiche {\r\n  max-width: 1100px;\r\n  margin: 0 auto 28px;\r\n  padding: 32px;\r\n  background: #fff;\r\n  border: 1px solid #e2e8f0;\r\n  border-radius: 14px;\r\n  box-shadow: 0 8px 28px rgba(15, 35, 65, 0.06);\r\n  color: #243247;\r\n}\r\n\r\n.fiche__header {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 20px;\r\n  padding-bottom: 26px;\r\n  border-bottom: 2px solid #e7edf5;\r\n}\r\n\r\n.fiche__sur-titre {\r\n  color: #416b9c;\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n  letter-spacing: 1.2px;\r\n}\r\n\r\n.fiche__header h1 {\r\n  margin: 10px 0;\r\n  color: #17365d;\r\n  font-size: 25px;\r\n  line-height: 1.35;\r\n}\r\n\r\n.fiche__header p {\r\n  margin: 0;\r\n  color: #68778a;\r\n  font-size: 14px;\r\n}\r\n\r\n.fiche__statut {\r\n  flex-shrink: 0;\r\n  padding: 8px 13px;\r\n  border-radius: 20px;\r\n  background: #fff4d6;\r\n  color: #875b00;\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n}\r\n\r\n.fiche__section {\r\n  padding: 24px 0;\r\n  border-bottom: 1px solid #e8edf3;\r\n}\r\n\r\n.fiche__section h2 {\r\n  margin: 0 0 20px;\r\n  color: #17365d;\r\n  font-size: 16px;\r\n  font-weight: 700;\r\n}\r\n\r\n.fiche__grille {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 20px 28px;\r\n}\r\n\r\n.fiche__champ {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 7px;\r\n  min-width: 0;\r\n}\r\n\r\n.fiche__champ > span,\r\n.fiche__destinations li > span {\r\n  color: #718096;\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n}\r\n\r\n.fiche__champ strong {\r\n  overflow-wrap: anywhere;\r\n  color: #243247;\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n}\r\n\r\n.fiche__champ p {\r\n  margin: 0;\r\n  color: #243247;\r\n  font-size: 14px;\r\n  white-space: pre-wrap;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.fiche__champ--large {\r\n  grid-column: 1 / -1;\r\n}\r\n\r\n.fiche__destinations {\r\n  display: grid;\r\n  gap: 12px;\r\n  margin: 0;\r\n  padding-left: 24px;\r\n}\r\n\r\n.fiche__destinations li {\r\n  padding-left: 5px;\r\n}\r\n\r\n.fiche__destinations li strong {\r\n  display: block;\r\n  margin-top: 5px;\r\n  font-size: 14px;\r\n}\r\n\r\n.fiche__table-conteneur {\r\n  width: 100%;\r\n  overflow-x: auto;\r\n}\r\n\r\n.fiche__table {\r\n  width: 100%;\r\n  border-collapse: collapse;\r\n  font-size: 13px;\r\n}\r\n\r\n.fiche__table th {\r\n  background: #f0f5fb;\r\n  color: #29496f;\r\n  text-align: left;\r\n  font-weight: 700;\r\n}\r\n\r\n.fiche__table th,\r\n.fiche__table td {\r\n  padding: 13px 14px;\r\n  border-bottom: 1px solid #e5ebf2;\r\n  vertical-align: top;\r\n}\r\n\r\n.fiche__table td {\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.fiche__vide {\r\n  color: #718096;\r\n  font-size: 14px;\r\n}\r\n\r\n.fiche__actions {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 12px;\r\n  padding-top: 25px;\r\n}\r\n\r\n@media (max-width: 650px) {\r\n  .fiche {\r\n    padding: 20px 16px;\r\n  }\r\n\r\n  .fiche__header {\r\n    flex-direction: column;\r\n  }\r\n\r\n  .page__header {\r\n    align-items: flex-start;\r\n    flex-direction: column;\r\n  }\r\n\r\n  .btn-historique {\r\n    width: 100%;\r\n  }\r\n\r\n  .page__actions {\r\n    width: 100%;\r\n    flex-direction: column;\r\n  }\r\n\r\n  .page__actions .btn-nouvelle-demande {\r\n    width: 100%;\r\n  }\r\n\r\n  .fiche__header h1 {\r\n    font-size: 21px;\r\n  }\r\n\r\n  .fiche__grille {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .fiche__champ--large {\r\n    grid-column: auto;\r\n  }\r\n\r\n  .fiche__actions {\r\n    flex-direction: column-reverse;\r\n  }\r\n\r\n  .fiche__actions .btn {\r\n    width: 100%;\r\n  }\r\n}\r\n", "// Styles compl\u00E9mentaires du formulaire \u00AB Demande de sortie \u00BB.\r\n// Charg\u00E9 apr\u00E8s demande-sortie.page.scss (voir styleUrls du composant) :\r\n// il n'y a plus rien \u00E0 coller dans l'ancien fichier.\r\n\r\n// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 Police unique pour tout le formulaire \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\r\n// Pour changer de police, modifiez uniquement cette variable.\r\n$police: 'Inter', 'Segoe UI', system-ui, -apple-system, Roboto, 'Helvetica Neue', Arial, sans-serif;\r\n\r\n:host {\r\n  font-family: $police;\r\n  color: #0f2a4a;\r\n}\r\n\r\n// Les champs et boutons n'h\u00E9ritent pas la police par d\u00E9faut : on la force.\r\n:host * {\r\n  font-family: inherit;\r\n}\r\n\r\n:host label,\r\n:host .services__titre {\r\n  font-size: .85rem;\r\n  font-weight: 600;\r\n  color: #0f2a4a;\r\n}\r\n\r\n:host input,\r\n:host select,\r\n:host textarea {\r\n  font-size: .92rem;\r\n  font-weight: 400;\r\n  color: #0f2a4a;\r\n}\r\n\r\n:host ::placeholder {\r\n  font-family: inherit;\r\n  font-size: .9rem;\r\n  color: #9aa7b8;\r\n  opacity: 1;\r\n}\r\n\r\n:host .erreur {\r\n  font-size: .78rem;\r\n  font-weight: 500;\r\n}\r\n\r\n:host .description {\r\n  font-size: .88rem;\r\n  color: #6b7a90;\r\n}\r\n\r\n// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 Grilles \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\r\n.grille--motif { grid-template-columns: 2fr 1fr; }\r\n.grille--objet { grid-template-columns: 2fr 1fr; }\r\n\r\n@media (max-width: 720px) {\r\n  .grille--motif,\r\n  .grille--objet { grid-template-columns: 1fr; }\r\n}\r\n\r\n// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 Sous-titres d'une section \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\r\n.sous-titre {\r\n  margin: 24px 0 10px;\r\n  font-size: .75rem;\r\n  font-weight: 700;\r\n  letter-spacing: .08em;\r\n  text-transform: uppercase;\r\n  color: #6b7a90;\r\n}\r\n\r\n.sous-titre:first-of-type { margin-top: 4px; }\r\n\r\n// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 Destinations (ligne compacte) \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\r\n.destinations-layout {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 2fr) minmax(220px, 1fr);\r\n  align-items: start;\r\n  gap: 1.5rem;\r\n}\r\n\r\n.destinations-layout__liste { min-width: 0; }\r\n\r\n.destinations {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  max-width: none;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.destination {\r\n  display: grid;\r\n  grid-template-columns: 30px minmax(0, 1fr) auto;\r\n  align-items: end;\r\n  gap: 10px;\r\n}\r\n\r\n.destination__num {\r\n  display: grid;\r\n  place-items: center;\r\n  width: 30px;\r\n  height: 30px;\r\n  margin-bottom: 6px;\r\n  border-radius: 50%;\r\n  background: #e0e9fc;\r\n  color: #1d4ed8;\r\n  font-size: .8rem;\r\n  font-weight: 700;\r\n}\r\n\r\n.destination__champ { margin: 0; }\r\n\r\n.destination__actions {\r\n  display: flex;\r\n  gap: 6px;\r\n  margin-bottom: 2px;\r\n}\r\n\r\n.btn.btn--icone {\r\n  display: grid;\r\n  place-items: center;\r\n  width: 38px;\r\n  height: 38px;\r\n  min-height: 0;\r\n  padding: 0;\r\n  border: 1px solid #d5deec;\r\n  border-radius: 10px;\r\n  background: #fff;\r\n  color: #1d4ed8;\r\n  font-size: .95rem;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n\r\n  &:hover:not(:disabled) { background: #eef3fd; }\r\n  &:disabled { opacity: .35; cursor: not-allowed; }\r\n}\r\n\r\n.btn.btn--icone.btn--danger {\r\n  color: #c62828;\r\n  border-color: #f0c4c4;\r\n\r\n  &:hover:not(:disabled) { background: #fdeeee; }\r\n}\r\n\r\n@media (max-width: 560px) {\r\n  .destination { grid-template-columns: 30px minmax(0, 1fr); }\r\n  .destination__actions { grid-column: 2; }\r\n}\r\n\r\n// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 Compteur d'objets \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\r\n.compteur {\r\n  display: inline-grid;\r\n  place-items: center;\r\n  min-width: 24px;\r\n  height: 24px;\r\n  margin-left: 8px;\r\n  padding: 0 7px;\r\n  border-radius: 12px;\r\n  background: #e0e9fc;\r\n  color: #1d4ed8;\r\n  font-size: .78rem;\r\n  font-weight: 700;\r\n  vertical-align: middle;\r\n}\r\n\r\n/* From Uiverse.io by ilkhoeri - https://uiverse.io/ilkhoeri/foolish-shrimp-59\r\n   MIT License, Copyright (c) ilkhoeri (ilkhoeri) */\r\n// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 Services : bouton inspir\u00E9 de Uiverse \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\r\n.services {\r\n  margin-top: .35rem;\r\n  padding: 1.15rem 1.2rem;\r\n  border: 1px solid rgb(214 228 248 / 82%);\r\n  border-radius: 16px;\r\n  background: rgb(248 251 255 / 84%);\r\n  box-shadow: 0 12px 28px rgb(11 43 91 / 8%), inset 0 1px 0 rgb(255 255 255 / 88%);\r\n  backdrop-filter: blur(10px) saturate(125%);\r\n}\r\n\r\n.services__titre {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: .8rem;\r\n  margin-bottom: .95rem;\r\n  padding-bottom: .8rem;\r\n  border-bottom: 1px solid rgb(196 213 239 / 72%);\r\n}\r\n\r\n.services__titre-label {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: .55rem;\r\n  color: #15345f;\r\n  font-size: .92rem;\r\n  font-weight: 750;\r\n}\r\n\r\n.services__titre-label i {\r\n  display: grid;\r\n  width: 1.9rem;\r\n  height: 1.9rem;\r\n  place-items: center;\r\n  border: 1px solid #d6e4fb;\r\n  border-radius: .6rem;\r\n  background: linear-gradient(145deg, #f4f8ff, #e8f0ff);\r\n  color: #2859b5;\r\n  font-size: .95rem;\r\n}\r\n\r\n.services__compte {\r\n  flex: none;\r\n  padding: .3rem .6rem;\r\n  border: 1px solid #dce7f8;\r\n  border-radius: 999px;\r\n  background: rgb(255 255 255 / 82%);\r\n  color: #526b91;\r\n  font-size: .72rem;\r\n  font-weight: 700;\r\n  white-space: nowrap;\r\n}\r\n\r\n.services__etat {\r\n  margin: .55rem 0;\r\n  color: #435a73;\r\n  font-size: .88rem;\r\n}\r\n\r\n.services__grille {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));\r\n  gap: .75rem;\r\n}\r\n\r\n.service-choice-btn {\r\n  --round: .75rem;\r\n  position: relative;\r\n  display: inline-flex;\r\n  width: 100%;\r\n  min-height: 3.75rem;\r\n  align-items: center;\r\n  justify-content: center;\r\n  overflow: hidden;\r\n  margin: 0;\r\n  padding: .85rem 1.2rem;\r\n  border: 0;\r\n  border-radius: var(--round);\r\n  background: radial-gradient(65.28% 65.28% at 50% 100%, rgb(91 224 255 / 72%) 0%, rgb(91 224 255 / 0%) 100%), linear-gradient(135deg, #2f80ed, #1554b4);\r\n  color: #fff;\r\n  text-align: center;\r\n  cursor: pointer;\r\n  isolation: isolate;\r\n  box-shadow: 0 8px 18px rgb(14 63 135 / 24%);\r\n  transition: transform .25s ease, box-shadow .25s ease, filter .25s ease;\r\n\r\n  &::before,\r\n  &::after { position: absolute; inset: var(--space); z-index: 0; border-radius: calc(var(--round) - var(--space)); content: ''; transition: all .5s ease-in-out; }\r\n  &::before { --space: 1px; background: linear-gradient(177.95deg, rgb(255 255 255 / 19%) 0%, rgb(255 255 255 / 0%) 100%); }\r\n  &::after { --space: 2px; background: radial-gradient(65.28% 65.28% at 50% 100%, rgb(91 224 255 / 72%) 0%, rgb(91 224 255 / 0%) 100%), linear-gradient(135deg, #2f80ed, #1554b4); }\r\n  &:hover { filter: brightness(1.08); box-shadow: 0 12px 24px rgb(14 63 135 / 32%); }\r\n  &:active { transform: scale(.97); }\r\n  &:focus-within { outline: 3px solid rgb(63 155 255 / 42%); outline-offset: 3px; }\r\n  &--active { box-shadow: 0 0 0 3px rgb(91 224 255 / 42%), 0 12px 24px rgb(14 63 135 / 32%); filter: saturate(1.15); }\r\n}\r\n\r\n.service-choice-btn__fold { position: absolute; z-index: 1; top: 0; right: 0; display: inline-block; width: 1rem; height: 1rem; border-bottom-left-radius: .5rem; border-top-right-radius: var(--round); background: radial-gradient(100% 75% at 55%, rgb(91 224 255 / 78%) 0%, rgb(91 224 255 / 0%) 100%); box-shadow: 0 0 3px rgb(0 0 0 / 30%); transition: all .5s ease-in-out; }\r\n.service-choice-btn__fold::after { position: absolute; top: 0; right: 0; width: 150%; height: 150%; transform: rotate(45deg) translateX(0%) translateY(-18px); background: #e8e8e8; content: ''; pointer-events: none; }\r\n.service-choice-btn:hover .service-choice-btn__fold { margin-top: -1rem; margin-right: -1rem; }\r\n.service-choice-btn__points { position: absolute; z-index: 1; inset: 0; overflow: hidden; width: 100%; height: 100%; pointer-events: none; }\r\n.service-choice-btn__point { position: absolute; bottom: -10px; width: 2px; height: 2px; border-radius: 9999px; background: #fff; animation: service-floating-points infinite ease-in-out; pointer-events: none; }\r\n@keyframes service-floating-points { 0% { transform: translateY(0); } 85% { opacity: 0; } 100% { transform: translateY(-55px); opacity: 0; } }\r\n.service-choice-btn__point:nth-child(1) { left: 10%; opacity: 1; animation-duration: 2.35s; animation-delay: .2s; }\r\n.service-choice-btn__point:nth-child(2) { left: 30%; opacity: .7; animation-duration: 2.5s; animation-delay: .5s; }\r\n.service-choice-btn__point:nth-child(3) { left: 25%; opacity: .8; animation-duration: 2.2s; animation-delay: .1s; }\r\n.service-choice-btn__point:nth-child(4) { left: 44%; opacity: .6; animation-duration: 2.05s; }\r\n.service-choice-btn__point:nth-child(5) { left: 50%; opacity: 1; animation-duration: 1.9s; }\r\n.service-choice-btn__point:nth-child(6) { left: 75%; opacity: .5; animation-duration: 1.5s; animation-delay: 1.5s; }\r\n.service-choice-btn__point:nth-child(7) { left: 88%; opacity: .9; animation-duration: 2.2s; animation-delay: .2s; }\r\n.service-choice-btn__point:nth-child(8) { left: 58%; opacity: .8; animation-duration: 2.25s; animation-delay: .2s; }\r\n.service-choice-btn__point:nth-child(9) { left: 98%; opacity: .6; animation-duration: 2.6s; animation-delay: .1s; }\r\n.service-choice-btn__point:nth-child(10) { left: 65%; opacity: 1; animation-duration: 2.5s; animation-delay: .2s; }\r\n.service-choice-btn__inner { position: relative; z-index: 2; display: inline-flex; width: 100%; align-items: center; justify-content: center; color: #fff; font-size: .92rem; font-weight: 650; line-height: 1.4; text-wrap: balance; }\r\n.service-choice-btn__name { overflow-wrap: anywhere; }\r\n.service-choice-btn__radio { position: absolute; top: 50%; left: 50%; z-index: 3; width: 1px; height: 1px; margin: 0; clip-path: inset(50%); opacity: 0; cursor: pointer; }\r\n.champ--erreur .service-choice-btn { box-shadow: 0 0 0 2px rgb(180 35 24 / 28%), 0 8px 18px rgb(14 63 135 / 24%); }\r\n\r\n@media (max-width: 560px) {\r\n  .services { padding: .9rem; }\r\n  .services__titre { align-items: flex-start; }\r\n  .services__titre-label { align-items: flex-start; font-size: .86rem; }\r\n  .services__titre-label i { flex: none; }\r\n  .services__compte { margin-top: .15rem; }\r\n  .services__grille { grid-template-columns: 1fr; }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  .service-choice-btn,\r\n  .service-choice-btn::before,\r\n  .service-choice-btn::after,\r\n  .service-choice-btn__fold { transition: none; }\r\n  .service-choice-btn__point { animation: none; }\r\n  .service-choice-btn:hover { transform: none; }\r\n}\r\n\r\n.page__fond-images {\r\n  position: absolute;\r\n  z-index: 0;\r\n  inset: 0;\r\n  overflow: hidden;\r\n  pointer-events: none;\r\n\r\n  &::after {\r\n    position: absolute;\r\n    inset: 0;\r\n    background: linear-gradient(100deg, rgb(5 36 87 / 28%), rgb(3 57 123 / 12%) 52%, rgb(5 30 70 / 28%));\r\n    content: \"\";\r\n  }\r\n}\r\n\r\n.molecule-network {\r\n  position: absolute;\r\n  inset: 0;\r\n  width: 100%;\r\n  height: 100%;\r\n  opacity: 0.78;\r\n}\r\n\r\n.molecule-network__mesh {\r\n  fill: none;\r\n  stroke: #72caff;\r\n  stroke-width: 1.25;\r\n  stroke-opacity: 0.34;\r\n}\r\n\r\n.molecule-network__nodes {\r\n  fill: #9cecff;\r\n  filter: drop-shadow(0 0 5px rgb(74 206 255 / 82%));\r\n  opacity: 0.78;\r\n}\r\n\r\n.molecule {\r\n  fill: #b7f4ff;\r\n  stroke: #83ddff;\r\n  stroke-linecap: round;\r\n  stroke-width: 1.8;\r\n  filter: drop-shadow(0 0 7px rgb(66 190 255 / 90%));\r\n  opacity: 0.9;\r\n  animation: molecule-drift 19s ease-in-out infinite alternate;\r\n\r\n  circle {\r\n    stroke: #d3f8ff;\r\n    stroke-width: 1.2;\r\n  }\r\n}\r\n\r\n.molecule--one { animation-duration: 24s; }\r\n.molecule--two { animation-duration: 28s; animation-delay: -11s; }\r\n.molecule--three { animation-duration: 22s; animation-delay: -7s; }\r\n.molecule--four { animation-duration: 26s; animation-delay: -15s; }\r\n\r\n.shooting-star {\r\n  position: absolute;\r\n  top: 10%;\r\n  left: -18%;\r\n  width: clamp(130px, 15vw, 210px);\r\n  height: 3px;\r\n  border-radius: 50%;\r\n  background: linear-gradient(90deg, transparent, rgb(116 220 255 / 45%) 55%, #fff);\r\n  box-shadow: 0 0 12px rgb(124 225 255 / 90%);\r\n  opacity: 0;\r\n  transform: rotate(35deg);\r\n  animation: shooting-star-pass 7s linear -1s infinite;\r\n\r\n  &::after {\r\n    position: absolute;\r\n    top: 50%;\r\n    right: -2px;\r\n    width: 7px;\r\n    height: 7px;\r\n    border-radius: 50%;\r\n    background: #fff;\r\n    box-shadow: 0 0 12px 3px rgb(143 231 255 / 100%);\r\n    content: \"\";\r\n    transform: translateY(-50%);\r\n  }\r\n}\r\n\r\n.shooting-star--two {\r\n  top: 28%;\r\n  animation: shooting-star-pass 8s linear -3s infinite;\r\n}\r\n\r\n.shooting-star--three {\r\n  top: 48%;\r\n  animation: shooting-star-pass 7.5s linear -5s infinite;\r\n}\r\n\r\n.shooting-star--four {\r\n  top: 68%;\r\n  animation: shooting-star-pass 9s linear -7s infinite;\r\n}\r\n\r\n@keyframes shooting-star-pass {\r\n  0% {\r\n    opacity: 0;\r\n    transform: translate3d(0, 0, 0) rotate(35deg);\r\n  }\r\n\r\n  10% {\r\n    opacity: 0.95;\r\n  }\r\n\r\n  55% {\r\n    opacity: 0.85;\r\n  }\r\n\r\n  100% {\r\n    opacity: 0;\r\n    transform: translate3d(125vw, 75vh, 0) rotate(35deg);\r\n  }\r\n}\r\n\r\n@keyframes molecule-drift {\r\n  from { translate: -24px 12px; }\r\n  to { translate: 38px -28px; }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  .molecule,\r\n  .shooting-star {\r\n    animation: none;\r\n  }\r\n}\r\n"] }]
    }], () => [{ type: i1.FormBuilder }, { type: i0.ChangeDetectorRef }, { type: i2.DemandeService }, { type: i3.Router }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(DemandeSortiePage, { className: "DemandeSortiePage", filePath: "src/app/features/demandes/views/demande-sortie/demande-sortie.page.ts", lineNumber: 45 }); })();
