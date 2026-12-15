# Lancer MeetupVote

MeetupVote est une appli web en HTML, CSS et JavaScript vanilla. Elle n'a besoin d'aucune dépendance pour fonctionner : les données sont enregistrées dans le localStorage du navigateur.

## Lancer l'appli en local

Depuis la racine du projet, lance un serveur local :

```powershell
python -m http.server 8080
```

Puis ouvre [http://localhost:8080](http://localhost:8080) dans ton navigateur.

Tu peux aussi utiliser la commande prévue par le projet, `npm start` (même port, 8080).

## Utiliser l'appli

- **Proposer un sujet** : saisis un titre, choisis un thème, puis valide. Le champ « Auteur » est facultatif : tu peux y mettre ton prénom, il n'est pas obligatoire.
- **Voter** : un seul vote par sujet et par appareil. Les votes sont anonymes : aucun nom n'est affiché.
- **Tri** : les sujets sont classés du plus voté au moins voté.
- **Filtre par thème** : les boutons « Tous », « IA », « dev », « test », « UX », « data » n'affichent que les sujets du thème choisi.
- **Exporter** : le bouton « Exporter » de l'en-tête télécharge un fichier `meetupvote-AAAA-MM-JJ.csv` avec les colonnes titre, auteur, thème, nombre de votes et date de proposition, séparées par des point-virgules (pour Excel en français), du plus voté au moins voté. Il contient tous les sujets, y compris les archivés. La date est vide pour les sujets de démonstration.
- **Espace organisatrice** : entre le code organisatrice pour clôturer un vote (plus de vote possible, le sujet reste visible) ou archiver un sujet (il sort de la liste et apparaît dans « Sujets archivés », où il peut être restauré).

Le code organisatrice est défini dans `js/config.js`. Il est visible dans le code : c'est acceptable pour une démo, pas pour une vraie appli.

## Données de démonstration

Au premier lancement, 8 sujets de démonstration autour de l'IA sont chargés (`js/demo-data.js`).

Pour repartir de zéro, supprime les données du site dans les outils de développement du navigateur (localStorage), puis recharge la page.

## Limites connues

- Les données restent dans le navigateur : elles ne sont pas partagées entre appareils.
- Sans compte, le « un vote par appareil » peut être contourné en changeant de navigateur.
- Le code organisatrice ne protège pas réellement les données.
