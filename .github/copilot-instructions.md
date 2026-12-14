# MeetupVote : consignes pour Copilot

- Réponds toujours en français.
- Stack : HTML, CSS et JavaScript vanilla, sans framework ni dépendance d'exécution.
- Code commenté, lisible par des débutants.
- Accessibilité WCAG AA obligatoire.
- Fichiers courts, un rôle par fichier.
- Le serveur local se lance avec `npm start` (http://localhost:8080) et les tests avec `npm test`.
- Les tests Playwright vont dans le dossier `tests/`.

## Cadrage

Ce dépôt est un atelier en plusieurs étapes. Respecte les règles détaillées dans `.github/instructions/cadrage-atelier.instructions.md`, en particulier :

- ne réalise que l'étape demandée par le prompt en cours, sans anticiper les suivantes ;
- ne lis pas `README.md`, `docs/issue-export-csv.md` ni `.github/prompts/` sauf si le prompt les cite ;
- ne modifie jamais `README.md` : la documentation de l'appli va dans `docs/lancer-appli.md`.
