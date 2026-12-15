# Backlog MeetupVote

Source : notes de la réunion de lancement (Marie, Karim, Sofia, Tom).

Priorisation MoSCoW : **Must** (indispensable pour le prochain meetup), **Should** (important), **Could** (souhaitable si le temps le permet), **Won't** (hors périmètre pour l'instant).

## Synthèse

| # | User story | Priorité |
|---|---|---|
| US1 | Proposer un sujet | Must |
| US2 | Voter anonymement pour un sujet | Must |
| US3 | Trier les sujets par nombre de votes | Must |
| US4 | Clôturer un vote et archiver un sujet | Must |
| US5 | Filtrer les sujets par thème | Should |
| US6 | Voir qui a voté | Could (à arbitrer, voir incohérences) |

## US1 : Proposer un sujet (Must)

En tant que membre de la communauté,
je veux proposer un sujet pour les prochains meetups,
afin que le groupe puisse voter pour les sujets qui l'intéressent.

Critères d'acceptation :

```gherkin
Fonctionnalité : Proposer un sujet

  Scénario : Proposition d'un sujet valide
    Étant donné que je suis sur la page de proposition de sujets
    Quand je saisis un titre et un thème, puis je valide
    Alors le sujet apparaît dans la liste des sujets en cours de vote

  Scénario : Proposition sans titre refusée
    Étant donné que je suis sur la page de proposition de sujets
    Quand je valide le formulaire sans saisir de titre
    Alors un message d'erreur explique que le titre est obligatoire
    Et aucun sujet n'est créé

  Scénario : Proposition sans création de compte
    Étant donné que je n'ai pas de compte MeetupVote
    Quand je propose un sujet
    Alors la proposition est enregistrée sans me demander de m'inscrire
```

## US2 : Voter anonymement pour un sujet (Must)

En tant que membre de la communauté,
je veux voter pour les sujets qui m'intéressent de façon anonyme,
afin de exprimer mon avis sans crainte du regard des autres.

Critères d'acceptation :

```gherkin
Fonctionnalité : Voter pour un sujet

  Scénario : Vote pour un sujet ouvert
    Étant donné qu'un vote est ouvert sur le sujet "Tests E2E avec Playwright"
    Quand je clique sur le bouton de vote de ce sujet
    Alors le nombre de votes du sujet augmente de 1
    Et mon vote n'est associé à mon nom nulle part

  Scénario : Un seul vote par personne et par sujet
    Étant donné que j'ai déjà voté pour le sujet "Tests E2E avec Playwright"
    Quand je tente de voter à nouveau pour ce sujet
    Alors mon vote n'est pas ajouté
    Et un message m'indique que j'ai déjà voté pour ce sujet

  Scénario : Vote impossible sur un vote clôturé
    Étant donné que le vote du sujet "Tests E2E avec Playwright" est clôturé
    Quand je tente de voter pour ce sujet
    Alors le bouton de vote est désactivé
    Et le nombre de votes ne change pas
```

## US3 : Trier les sujets par nombre de votes (Must)

En tant que membre de la communauté,
je veux voir les sujets classés par nombre de votes,
afin d'identifier rapidement les sujets les plus demandés.

Critères d'acceptation :

```gherkin
Fonctionnalité : Trier les sujets

  Scénario : Tri par défaut
    Étant donné que plusieurs sujets ont des nombres de votes différents
    Quand j'affiche la liste des sujets
    Alors les sujets sont classés du plus voté au moins voté

  Scénario : Mise à jour du classement après un vote
    Étant donné que le sujet "Accessibilité WCAG" a un vote de moins que le premier sujet
    Quand je vote pour le sujet "Accessibilité WCAG"
    Alors la liste est reclassée selon le nouveau nombre de votes

  Scénario : Égalité de votes
    Étant donné que deux sujets ont le même nombre de votes
    Quand j'affiche la liste des sujets
    Alors les deux sujets sont affichés dans un ordre stable à chaque affichage
```

## US4 : Clôturer un vote et archiver un sujet (Must)

En tant qu'organisatrice du meetup,
je veux clôturer un vote et archiver un sujet,
afin de figer les résultats avant de préparer le programme.

Critères d'acceptation :

```gherkin
Fonctionnalité : Clôturer et archiver

  Scénario : Clôture d'un vote par l'organisatrice
    Étant donné que je suis connectée en tant qu'organisatrice
    Et que le vote du sujet "Tests E2E avec Playwright" est ouvert
    Quand je clôture ce vote
    Alors plus aucun vote n'est accepté pour ce sujet
    Et le sujet est marqué comme clôturé

  Scénario : Archivage d'un sujet
    Étant donné que je suis connectée en tant qu'organisatrice
    Quand j'archive le sujet "Accessibilité WCAG"
    Alors le sujet n'apparaît plus dans la liste principale

  Scénario : Accès réservé à l'organisatrice
    Étant donné que je suis un membre qui n'est pas organisatrice
    Quand j'affiche un sujet
    Alors les actions "Clôturer" et "Archiver" ne sont pas proposées
```

## US5 : Filtrer les sujets par thème (Should)

En tant que membre de la communauté,
je veux filtrer les sujets par thème,
afin de ne voir que les sujets qui me concernent.

Critères d'acceptation :

```gherkin
Fonctionnalité : Filtrer par thème

  Scénario : Filtre sur un thème
    Étant donné que des sujets existent dans les thèmes "dev", "test" et "UX"
    Quand je sélectionne le thème "test"
    Alors seuls les sujets du thème "test" sont affichés

  Scénario : Retour à la liste complète
    Étant donné que le filtre "test" est actif
    Quand je désélectionne le filtre
    Alors tous les sujets sont à nouveau affichés, toujours triés par votes

  Scénario : Aucun sujet dans le thème
    Étant donné qu'aucun sujet n'existe dans le thème "data"
    Quand je sélectionne le thème "data"
    Alors un message indique qu'aucun sujet ne correspond à ce thème
```

## US6 : Voir qui a voté (Could, à arbitrer)

En tant qu'organisatrice du meetup,
je veux voir qui a voté pour chaque sujet,
afin de relancer les membres qui ne votent jamais.

Critères d'acceptation :

```gherkin
Fonctionnalité : Voir les votants

  Scénario : Liste des votants visible par l'organisatrice
    Étant donné que je suis connectée en tant qu'organisatrice
    Quand j'affiche le détail d'un sujet
    Alors la liste des personnes ayant voté pour ce sujet est affichée

  Scénario : Liste des votants masquée pour les membres
    Étant donné que je suis un membre qui n'est pas organisatrice
    Quand j'affiche le détail d'un sujet
    Alors la liste des votants n'est pas affichée
```

Cette story dépend d'une décision métier : elle est en contradiction avec le vote anonyme (voir incohérences).

## Incohérences relevées

1. **Vote anonyme vs. visibilité des votants** : Marie demande des votes anonymes (« sinon les gens osent pas »), Karim demande d'afficher qui a voté. Les deux exigences sont incompatibles.
2. **Pas de compte vs. un seul vote par personne** : sans compte, rien n'identifie une personne. Il faut définir comment on garantit « un vote par personne » (cookie, identifiant de navigateur, adresse IP, simple confiance). Chaque méthode a ses limites : un même membre peut voter depuis plusieurs appareils ou navigateurs.
3. **« Clôturer » vs. « archiver »** : les deux actions sont citées sans définition. On ne sait pas si un sujet archivé reste visible, ni si un vote clôturé peut être rouvert.
4. **Deadline « dans 3 semaines »** : on ne sait pas s'il s'agit de la date du prochain meetup ou de la date de fin des votes, ni de la date exacte.
5. **Liste des thèmes** : « dev, test, UX, data... » est incomplète. La liste fermée des thèmes n'est pas figée.
6. **Qui peut proposer un sujet** : « les membres » n'est pas défini. Sans compte, on ne sait pas comment distinguer un membre d'une personne externe. Il n'est pas précisé non plus si les propositions sont modérées avant d'être visibles.
7. **Export** : « export pour préparer le programme ? à voir » n'est pas tranché. Le format et le contenu de l'export restent inconnus.
8. **Usage mobile** : Sofia indique un usage surtout mobile pendant les pauses, sans critère chiffré (navigateurs, tailles d'écran, connexion réseau).

## Questions à poser au métier

1. Les votes doivent-ils être totalement anonymes, ou l'organisatrice peut-elle voir qui a voté ? Peut-on choisir entre les deux ? (Marie, Karim)
2. Sans création de compte, quelle méthode acceptez-vous pour empêcher un double vote, sachant qu'elle peut être contournée ?
3. Quelle est la différence exacte entre clôturer et archiver un sujet ? Un sujet archivé est-il visible ? Peut-on rouvrir un vote clôturé ?
4. La « deadline dans 3 semaines » correspond-elle à la date du prochain meetup ou à la fin des votes ? Quelle est la date exacte ?
5. Quelle est la liste complète et définitive des thèmes ?
6. Qui peut proposer un sujet ? Les propositions doivent-elles être validées par l'organisatrice avant publication ?
7. Quel usage attendez-vous de l'export ? Quel format (CSV, texte, autre) et quelles colonnes ?
8. Quels navigateurs et quelles tailles d'écran faut-il prendre en charge en priorité ?
