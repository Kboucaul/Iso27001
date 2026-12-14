/**
 * Version unique : tout est ouvert
 *
 * L'app ISO 27001 n'a pas de version « découverte » à vendre. Ces définitions remplacent celles de la
 * version à vendre de l'app Électricien (isPro, FREE, lockBtn…) pour que le moteur commun reste identique.
 */

const VENTE = false;
const VENTE_CONTACT = 'Kévin Boucault';
const FREE = { modules: 99, asc: Infinity, bulLevels: Infinity, diagLevel: 4 };
const isPro = () => true;
function proScreen(back) {
  go(back);
}
function lockBtn() {}
function proDecorateHome() {}
