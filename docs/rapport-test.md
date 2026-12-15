# Rapport de test exploratoire : MeetupVote

- Cible : http://localhost:8080 (serveur `http-server`, version de `index.html` après les corrections d'accessibilité)
- Méthode : scénarios Playwright (Chromium) pilotés par de vrais clics et saisies, sur des données vidées avant le test. Pour certains cas, l'état est modifié directement dans le DOM pour simuler un contournement de l'interface (désactivation du bouton, suppression de `maxlength`).
- Critères : `docs/backlog.md`, US1 à US6, plus les cas limites demandés.
- Gravité : **Bloquant** (empêche un parcours), **Majeur** (parcours contournable mais faux), **Mineur** (défaut mineur ou message incorrect), **Info** (hors périmètre), `—` (critère validé).

## Critères Gherkin

| Critère | Résultat | Preuve | Gravité |
|---|---|---|---|
| US1-S1 : proposition valide, le sujet apparaît dans la liste | OK | Statut « Sujet « Test exploratoire valide » ajouté. » ; carte présente dans la liste | — |
| US1-S2 : titre vide refusé, message d'erreur, aucun sujet créé | OK | Erreur « Le titre est obligatoire. » ; nombre de sujets 8 → 8 | — |
| US1-S3 : proposition possible sans création de compte | OK | Champs de la page : `topic-title`, `topic-theme`, `organizer-code` ; aucun champ de compte ; proposition acceptée sans connexion | — |
| US2-S1 : vote sur sujet ouvert, +1 et aucun nom affiché | OK | « Évaluer un LLM » : 5 → 6 ; `localStorage` `meetupvote.voted` = `["demo-6"]` ; aucun champ de nom | — |
| US2-S2 : un seul vote par personne et par sujet | OK | Bouton désactivé ; clic forcé : 6 votes ; contournement JS : 6 votes et message « Tu as déjà voté pour ce sujet sur cet appareil. » ; après rechargement : bouton toujours désactivé, 6 votes | — |
| US3-S1 : tri par défaut du plus voté au moins voté | OK | Ordre initial des votes : 12, 9, 8, 7, 6, 5, 4, 3 | — |
| US3-S2 : classement mis à jour après un vote | OK | « Accessibilité » : 4 → 5 ; ordre après vote : 12, 9, 9, 7, 6, 5, 3, 0… | — |
| US3-S3 : égalité de votes, ordre alphabétique stable | OK | « Aaa égalité test » (pos. 11) avant « Bbb égalité test » (pos. 13) ; ordre identique après rechargement | — |
| US4-S1 : clôture, plus aucun vote accepté, sujet marqué clôturé | OK | Info « 6 votes · vote clôturé » ; bouton désactivé ; contournement JS : message « Le vote de ce sujet est clôturé. », 6 votes | — |
| US4-S2 : archivage, sujet retiré de la liste principale | OK | Liste principale : 0 occurrence ; « Sujets archivés » : 1 occurrence | — |
| US4-S3 : en mode membre, aucun bouton Clôturer ou Archiver | OK | 0 bouton `close` ou `archive` visible | — |
| US5-S1 : filtre sur un thème | OK | Thème « test » : 2 sujets affichés, tous de thème « test » | — |
| US5-S2 : retour à « Tous », liste complète et triée | OK | 13 sujets affichés, ordre correct | — |
| US5-S3 : thème sans sujet, message « aucun sujet ne correspond à ce thème » | OK (corrigé) | Thème « dev » sans sujet affiche « Aucun sujet ne correspond à ce thème. » (test `tests/filtre.spec.js`) | — |
| US6-S1 : liste des votants visible par l'organisatrice | Non implémenté | Aucun élément « votant » dans l'interface | Info (US6 = Could, hors Must) |
| US6-S2 : liste des votants masquée pour les membres | Non implémenté | Dépend de US6-S1 | Info (US6 = Could, hors Must) |

## Cas limites

| Cas | Résultat | Preuve | Gravité |
|---|---|---|---|
| Titre vide | OK | Voir US1-S2 | — |
| Titre composé d'espaces uniquement | OK | Erreur « Le titre est obligatoire. » ; 8 → 8 sujets | — |
| Titre de 300 caractères saisi normalement | OK (corrigé) | Erreur « Le titre ne doit pas dépasser 120 caractères. » ; aucun sujet créé (test `tests/proposition.spec.js`) | — |
| Titre de 300 caractères, champ contourné (`maxlength` retiré) | OK | Erreur « Le titre ne doit pas dépasser 120 caractères. » ; 11 → 11 sujets | — |
| Emojis (« 🚀 IA & écologie 🌱 ✅ — test ») | OK | Titre affiché à l'identique | — |
| Double vote (clic forcé, appel direct au clic, rechargement) | OK | Voir US2-S2 | — |
| Double clic rapide sur « Voter » | OK | 8 → 9 votes après double clic | — |
| `<script>alert(1)</script>` comme titre | OK | 0 boîte de dialogue ; 0 balise `script` dans la liste ; texte affiché tel quel | — |
| Mauvais code organisatrice | OK | Message « Code incorrect. » ; champ marqué `aria-invalid` | — |
| Erreurs JavaScript à l'exécution | OK | 0 erreur `pageerror` pendant les scénarios | — |

## Anomalies

Les deux anomalies mineures ont été corrigées dans l'appli et sont couvertes par les tests automatisés (`tests/`). Voir le résumé dans la session pour le détail des corrections.

## Notes de méthode

- Un premier passage du contrôle US5-S3 était mal conçu : le sujet de test `<script>` (thème « dev ») restait dans le filtre. J'ai archivé ce sujet, puis relancé le contrôle. Le résultat rapporté est celui du second passage.
- Le « double vote » par contournement JS et le retrait de `maxlength` sont des manipulations du DOM, pas des actions d'un utilisateur ordinaire. Ils servent à vérifier la logique côté code.
- Les données de test ont été écrites dans le `localStorage` du navigateur de test. Elles ne sont pas dans le dépôt.
