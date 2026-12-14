# MeetupVote : atelier IA agentique avec GitHub Copilot

Ce dépôt contient tout ce qu'il faut pour refaire, chez vous, la démo **« De l'idée à la pull request en 25 minutes »** présentée par Fanny LANGLOIS et Ludovic DEROCHE à la Communauté IA Grenoble, le 15 décembre.

Le fil rouge : **MeetupVote**, une petite appli qui permet aux membres de la communauté de proposer des sujets pour les prochains meetups et de voter pour leurs préférés. Vous partez de notes de réunion brutes, et un agent IA vous aide à chaque étape. Il n'y a **aucun code de l'appli** dans ce dépôt : c'est l'agent qui va l'écrire.

| # | Exercice | Pour qui | Durée |
|---|----------|----------|-------|
| 1 | Notes de réunion → backlog | BA, PO, chefs de projet | 10 min |
| 2 | Backlog et croquis → appli qui tourne | Devs, UX | 15 min |
| 3 | Tests exploratoires, tests automatisés et correction | Testeurs | 15 min |
| 4 | Issue déléguée → pull request, puis reporting | Tout le monde | 15 min + attente |

Chaque exercice peut se faire seul, mais ils s'enchaînent : faites-les dans l'ordre la première fois.

---

## Prérequis

- **VS Code** à jour, avec l'extension **GitHub Copilot** (Copilot Chat inclus).
- Un abonnement Copilot. L'exercice 4 (Copilot coding agent) demande **Copilot Pro, Pro+, Business ou Enterprise**, avec le coding agent activé sur votre dépôt.
- **Node.js 20 ou plus récent** (pour le serveur local et Playwright).
- Git, et ce dépôt copié dans **votre propre compte GitHub** : **[👉 créer ma copie du dépôt](https://github.com/new?template_name=meetupvote&template_owner=ludovicderochethales)** (ou bouton « Use this template » en haut de cette page). Une copie personnelle est indispensable pour l'exercice 4, qui assigne une issue à Copilot.

## Installation (5 minutes)

```bash
git clone https://github.com/<votre-compte>/meetupvote.git
cd meetupvote
npm install
npx playwright install chromium
code .
```

### Erreur de certificat SSL derrière un proxy d'entreprise

Si `npm install` ou `npx playwright install` échoue avec une erreur comme `SELF_SIGNED_CERT_IN_CHAIN`, `UNABLE_TO_GET_ISSUER_CERT_LOCALLY` ou `unable to verify the first certificate`, c'est en général le proxy de l'entreprise qui inspecte le trafic.

**Solution recommandée : indiquer le certificat de l'entreprise.** Demandez le fichier `.pem` du certificat racine à votre équipe IT, puis :

```bash
npm config set cafile "C:\chemin\vers\certificat-entreprise.pem"
```

Pour Playwright, qui télécharge le navigateur en dehors de npm, ajoutez le même certificat avec la variable `NODE_EXTRA_CA_CERTS` :

```powershell
# PowerShell
$env:NODE_EXTRA_CA_CERTS="C:\chemin\vers\certificat-entreprise.pem"; npx playwright install chromium
```

**Solution de secours : désactiver la vérification SSL le temps de l'installation.**

```bash
# 1. npm
npm config set strict-ssl false
npm install
```

```powershell
# 2. Playwright, dans PowerShell (la variable ne vaut que pour ce terminal)
$env:NODE_TLS_REJECT_UNAUTHORIZED="0"; npx playwright install chromium
```

```bat
:: 2. Playwright, dans l'invite de commandes Windows (cmd)
set "NODE_TLS_REJECT_UNAUTHORIZED=0" && npx playwright install chromium
```

```bash
# 2. Playwright, dans Git Bash, macOS ou Linux
NODE_TLS_REJECT_UNAUTHORIZED=0 npx playwright install chromium
```

```bash
# 3. Si git clone échoue aussi, pour ce seul clone
git -c http.sslVerify=false clone https://github.com/<votre-compte>/meetupvote.git
```

> ⚠️ **Réactivez la vérification dès que l'installation est terminée :** `npm config set strict-ssl true`, et fermez le terminal où vous avez défini `NODE_TLS_REJECT_UNAUTHORIZED`. Sans vérification SSL, rien ne garantit que les paquets téléchargés n'ont pas été modifiés en route.

Le serveur Playwright MCP (`.vscode/mcp.json`) est lui aussi téléchargé par `npx` au premier démarrage. S'il ne démarre pas pour la même raison, lancez une fois `npx @playwright/mcp@latest --help` dans un terminal où le contournement est actif, puis redémarrez le serveur dans VS Code.

### Configurer VS Code

Une fois l'installation terminée, dans VS Code :

1. Ouvrez **Copilot Chat** (`Ctrl+Alt+I` / `Cmd+Ctrl+I`) et choisissez le mode **Agent** dans la liste en bas du chat.
2. Ouvrez `.vscode/mcp.json` et cliquez sur **Start** au-dessus des serveurs `playwright` et `github`. Le serveur GitHub vous demandera de vous connecter.
3. Vérifiez avec l'icône 🔧 (outils) du chat que les outils Playwright et GitHub apparaissent.

Le fichier `.github/copilot-instructions.md` est lu automatiquement par Copilot à chaque demande : il fixe la langue, la stack et les règles du projet. Ouvrez-le, c'est un bon exemple de « contexte partagé ».

Le fichier `.github/instructions/cadrage-atelier.instructions.md` **cadre l'agent** : il ne réalise que l'étape demandée, ne travaille qu'à partir des fichiers cités dans le prompt, et ne lit pas ce guide ni les fichiers des exercices suivants. Sans lui, l'agent a tendance à explorer tout le dépôt et à prendre de l'avance, par exemple en codant l'export CSV de l'exercice 4 dès l'exercice 1. Essayez de le désactiver pour voir la différence : c'est une bonne leçon sur l'importance du cadrage.

### Lancer les exercices

Chaque prompt existe en deux formes :

- **Prompt prêt à l'emploi** : tapez `/` dans le chat, puis le nom du fichier, par exemple `/1-backlog`. Les fichiers sont dans `.github/prompts/`.
- **Texte à copier** : les mêmes prompts sont recopiés ci-dessous.

> **Conseil :** faites un commit après chaque exercice (`git add -A && git commit -m "exercice 1"`). Si l'agent part dans une mauvaise direction, vous pourrez revenir en arrière.

---

## Exercice 1 : des notes de réunion au backlog (BA / PO)

**Entrée :** [`notes-reunion.md`](notes-reunion.md), des notes prises à la volée, avec des fautes et deux contradictions cachées.

**Prompt 1** (`/1-backlog`) :

```text
Tu es Business Analyst. Lis #file:notes-reunion.md :
ce sont les notes brutes de notre réunion de lancement.

1. Rédige docs/backlog.md : 5 à 7 user stories
   « En tant que… je veux… afin de… », priorisées en MoSCoW.
2. Pour chaque story, 2 à 3 critères d'acceptation
   en Gherkin français (Étant donné / Quand / Alors).
3. Termine par les incohérences relevées et
   les questions à poser au métier.

Ne code rien pour l'instant.
```

**Prompt 2** (`/1-issues`, nécessite le serveur GitHub MCP) :

```text
Pour chaque story « Must » de #file:docs/backlog.md,
crée une issue GitHub dans ce dépôt, avec le label user-story
et les critères d'acceptation dans la description.
```

Variante sans serveur GitHub :

```text
Propose une réponse à chaque question ouverte de #file:docs/backlog.md,
avec ses avantages et ses inconvénients,
pour préparer l'atelier avec le métier.
```

**À observer :** l'agent a-t-il trouvé les deux contradictions ? (indice : l'anonymat des votes et l'absence de compte).

---

## Exercice 2 : du backlog à une appli qui tourne (Dev / UX)

**Prompt 1** (`/2-appli`) :

```text
Développe les stories « Must » de #file:docs/backlog.md.

- Appli web MeetupVote en HTML, CSS et JavaScript,
  sans framework ni dépendance, données en localStorage.
- Design moderne, responsive et accessible (WCAG AA).
- Ajoute 8 sujets de démo réalistes autour de l'IA.
- docs/lancer-appli.md explique comment lancer l'appli.

Présente d'abord ton plan, puis implémente,
puis lance le serveur local avec npm start et donne-moi l'URL.
```

L'appli est servie sur <http://localhost:8080>.

**Prompt 2** (`/2-croquis`) : dessinez la page d'accueil dont vous rêvez sur un post-it, prenez-la en photo et glissez l'image dans le chat (ou utilisez [`docs/croquis.png`](docs/croquis.png)).

```text
Voici le croquis de la page d'accueil fait au tableau.
Adapte l'interface pour suivre cette disposition,
ajoute un mode sombre automatique et une animation
quand on vote. Vérifie que tout fonctionne encore.
```

**Prompt 3** (`/2-accessibilite`) :

```text
Fais une revue d'accessibilité de l'appli (contrastes,
clavier, lecteur d'écran). Liste les problèmes par
gravité et corrige les trois plus graves.
```

---

## Exercice 3 : tester, automatiser, corriger (Testeurs)

L'appli doit tourner (`npm start`) dans un terminal.

**Prompt 1** (`/3-exploratoire`, nécessite le serveur Playwright MCP) :

```text
Avec les outils Playwright, teste http://localhost:8080
comme un testeur exploratoire :

- vérifie chaque critère Gherkin de #file:docs/backlog.md
- essaie les cas limites : titre vide, 300 caractères,
  emojis, double vote, <script>alert(1)</script>

Écris docs/rapport-test.md avec un tableau :
critère | résultat | preuve | gravité.
```

**Prompt 2** (`/3-tests-auto`) :

```text
Transforme les scénarios de #file:docs/rapport-test.md
en tests Playwright dans le dossier tests/.
Exécute-les avec npm test.

Corrige ensuite le code de l'appli jusqu'à ce que
tous les tests passent. Tu n'as pas le droit de
modifier les tests pour les faire passer.

Termine par un résumé : bugs trouvés, corrections
faites, et ce qu'il reste à tester à la main.
```

La configuration Playwright (`playwright.config.js`) démarre le serveur toute seule pendant les tests.

---

## Exercice 4 : déléguer une issue, puis faire le reporting (Tout le monde)

Cet exercice a besoin de l'appli sur GitHub : **poussez d'abord votre travail** (`git push`).

1. Sur GitHub, créez une issue avec le texte de [`docs/issue-export-csv.md`](docs/issue-export-csv.md).
2. Dans le panneau **Assignees**, choisissez **Copilot**. Un 👀 apparaît : l'agent a pris la tâche.
3. Allez prendre un café. Après quelques minutes, une pull request apparaît, avec le journal de ce que l'agent a fait.
4. Relisez-la comme celle d'un collègue, puis laissez ce commentaire sur la pull request :

```text
@copilot Utilise le point-virgule comme séparateur
pour qu'Excel en français ouvre bien le fichier,
et ajoute la date de proposition en dernière colonne.
Mets à jour le test de l'export en conséquence.
```

5. Une fois la PR fusionnée (`git pull`), lancez le reporting (`/4-sprint-review`) :

```text
Analyse l'historique git, #file:docs/backlog.md
et #file:docs/rapport-test.md. Rédige
docs/sprint-review.md pour un comité non technique,
une page maximum : ce qui est livré, ce qui reste,
les risques et les décisions attendues.
```

**Bonus :** collez `docs/sprint-review.md` dans [claude.ai](https://claude.ai) avec ce prompt :

```text
Transforme ce compte-rendu en 5 slides pour notre
comité de pilotage : un message clé par slide,
sobre, sans jargon technique.
```

---

## Les 5 réflexes à garder

1. **Donner du contexte** : des fichiers avec `#file` et des consignes partagées (`.github/copilot-instructions.md`).
2. **Demander un plan d'abord** : on valide la direction avant qu'il ne modifie quoi que ce soit.
3. **Exiger une preuve** : lancer l'appli, exécuter les tests, montrer le résultat.
4. **Avancer par petits pas** : une demande claire à la fois, et un commit après chaque étape.
5. **Rester le pilote** : relire, valider, et ne jamais partager de données sensibles.

L'agent ne donne jamais deux fois exactement le même résultat : c'est normal. Si une étape échoue, relancez-la ou demandez-lui d'expliquer ce qui bloque.

## Votre défi

Commencez par **[créer votre copie du dépôt](https://github.com/new?template_name=meetupvote&template_owner=ludovicderochethales)**, faites les exercices, puis refaites-en un sur **un vrai sujet de votre travail**, en 30 minutes, et partagez le résultat sur le canal Teams [TSN-FR-Communauté IA Grenoble](https://teams.microsoft.com/l/team/19%3ANsI3fq66GVu8THeR59RSoliewQNdLepEeLgUrjaaTtM1%40thread.tacv2/conversations?groupId=6f778ce3-3559-4e30-80bf-7350cc0c4866&tenantId=6e603289-5e46-4e26-ac7c-03a85420a9a5).

## Contenu du dépôt

```text
.
├── README.md                        ce guide
├── notes-reunion.md                 entrée de l'exercice 1
├── docs/
│   ├── croquis.png                  croquis de secours pour l'exercice 2
│   └── issue-export-csv.md          issue de l'exercice 4
├── .github/
│   ├── copilot-instructions.md      consignes lues par Copilot à chaque demande
│   ├── instructions/
│   │   └── cadrage-atelier.instructions.md   cadrage : une étape à la fois
│   └── prompts/                     les prompts des exercices (/1-backlog, …)
├── .vscode/
│   ├── mcp.json                     serveurs MCP Playwright et GitHub
│   └── extensions.json              extensions recommandées
├── package.json                     npm start (serveur local) et npm test (Playwright)
└── playwright.config.js             configuration des tests
```
