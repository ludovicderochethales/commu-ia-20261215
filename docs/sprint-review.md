# Revue de sprint : MeetupVote

Date : 15 décembre 2026 · Public : comité de pilotage (non technique)

## En une phrase

L'appli de vote fonctionne sur un seul navigateur et couvre tout le périmètre **Must** du backlog. Elle n'est **pas encore prête pour un vote réel** : les votes ne sont pas partagés entre participants.

## Ce qui est livré

Une démo fonctionnelle (commit du 15/12/2026), testée de bout en bout par des scénarios automatisés et par un test exploratoire.

| Besoin | Priorité | Statut |
|---|---|---|
| Proposer un sujet | Indispensable | Livré |
| Voter anonymement (un vote par sujet et par appareil) | Indispensable | Livré |
| Trier les sujets par nombre de votes | Indispensable | Livré |
| Clôturer un vote et archiver un sujet (organisatrice) | Indispensable | Livré |
| Filtrer par thème | Important | Livré |
| Voir qui a voté | Souhaitable | Non réalisé (voir décisions) |

Sur le test exploratoire : **15 critères sur 17 validés**, et les 10 cas limites testés passent (titres vides ou trop longs, double clic, saisie de code HTML, mauvais code organisatrice, etc.). Les deux anomalies mineures trouvées ont été corrigées.

## Ce qui reste

- **Vote partagé entre participants** : non réalisé (voir risque 1).
- **Voir qui a voté** : non réalisé, et bloqué par une contradiction avec le vote anonyme.
- **Export pour préparer le programme** : demandé dans l'issue #1 et réalisé dans la PR #2, encore en brouillon et non fusionnée. Elle ajoute un export CSV (titre, auteur, thème, votes, date de proposition) et un champ auteur facultatif. Aucun contrôle automatique n'a été lancé sur cette PR.
- **Validation sur d'autres navigateurs et sur téléphone** : tests faits sur Chromium uniquement, alors que l'usage mobile est attendu pendant les pauses.

## Risques

1. **Pas de données partagées (critique).** Chaque sujet et chaque vote est stocké dans le navigateur de l'appareil qui l'a créé. Un vote donné sur un téléphone n'apparaît pas sur l'ordinateur de l'organisatrice. En l'état, l'appli ne peut pas servir à un vote de groupe.
2. **Double vote contournable.** La protection repose sur l'appareil : un membre peut voter depuis un autre appareil ou effacer ses données de navigateur.
3. **Accès organisatrice faible.** Le code d'accès est écrit dans le code source et visible par quiconque le consulte. Acceptable pour une démo, pas pour un usage réel.
4. **Exigences contradictoires.** Marie veut un vote anonyme, Karim veut voir qui a voté.
5. **Règles métier floues.** La différence entre « clôturer » et « archiver » n'est pas définie. La « deadline dans 3 semaines » n'est pas datée.

## Décisions attendues

1. **Hébergement des données** : faut-il une base partagée (service en ligne) avant le prochain meetup, avec le coût et le délai qui en découlent ? Ou se limite-t-on à un usage sur un seul écran en salle ?
2. **Anonymat** : votes totalement anonymes, ou visibilité des votants pour l'organisatrice (US6) ? Un choix entre les deux est-il possible ?
3. **Double vote** : acceptez-vous la protection actuelle (par appareil), sachant qu'elle est contournable ?
4. **Accès organisatrice** : faut-il un vrai identifiant personnel plutôt que le code partagé ?
5. **Règles de vote** : que signifient « clôturer » et « archiver », et peut-on rouvrir un vote ?
6. **Calendrier** : la « deadline dans 3 semaines » correspond-elle à la date du meetup ou à la fin des votes ? Quelle date exacte ?
7. **Thèmes** : confirmez-vous la liste IA, dev, test, UX, data ?
8. **Export** : faut-il fusionner la PR #2 ? Aujourd'hui, l'export est accessible à tout le monde, y compris aux sujets archivés : doit-il être réservé à l'organisatrice ? Le format retenu (colonnes séparées par des points-virgules, compatible Excel français) vous convient-il ?
9. **Priorités techniques** : quels navigateurs et quels téléphones faut-il garantir ?

## Prochaine étape proposée

Trancher les décisions 1 à 3 avant de lancer toute nouvelle étape : elles conditionnent l'architecture et le calendrier.
