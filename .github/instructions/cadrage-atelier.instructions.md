---
applyTo: "**"
description: "Cadrage de l'agent pendant l'atelier MeetupVote : un exercice à la fois, sur les seuls fichiers cités"
---
# Cadrage de l'atelier MeetupVote

Ce dépôt sert à un atelier en 4 exercices qui s'enchaînent. Chaque prompt correspond à **une seule étape**. Ces règles priment sur ta tendance à explorer le dépôt ou à anticiper la suite.

## 1. Ne fais que l'étape demandée

- Réalise uniquement ce que demande le prompt en cours, rien de plus.
- N'anticipe jamais une étape suivante, même si tu la devines. Par exemple : pas de code pendant la rédaction du backlog, pas de tests automatisés pendant le développement de l'appli, pas d'export CSV tant qu'on ne te le demande pas.
- Si tu repères une amélioration qui sort du périmètre, mentionne-la en une ligne à la fin de ta réponse, sans la réaliser.

## 2. Tes seules sources

- Les fichiers cités avec `#file` (ou joints) dans le prompt en cours.
- Les fichiers que tu as toi-même produits aux étapes précédentes (`docs/backlog.md`, `docs/rapport-test.md`, le code de l'appli, les tests).
- Ne parcours pas le dépôt à la recherche d'autres spécifications.

## 3. Fichiers réservés aux participants

Ces fichiers sont le guide de l'atelier, écrit pour des humains. Ne les lis pas, ne t'en inspire pas et ne les modifie pas, sauf si le prompt en cours les cite explicitement :

- `README.md`
- `docs/issue-export-csv.md`
- tout le dossier `.github/prompts/`

## 4. Fichiers à ne pas modifier

- `README.md` est le guide de l'atelier : ne le remplace jamais. La documentation de l'appli va dans `docs/lancer-appli.md`.
- `.github/`, `.vscode/`, `package.json` et `playwright.config.js` : ne les modifie que si le prompt le demande. Si une modification te semble indispensable, propose-la et explique pourquoi avant de la faire.

## 5. Quand une information manque

Si les fichiers cités ne suffisent pas, pose la question ou indique clairement l'hypothèse que tu prends, plutôt que de chercher la réponse ailleurs dans le dépôt.
