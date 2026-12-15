// Affichage de MeetupVote : tout le HTML est créé avec createElement et textContent
// pour que les titres saisis ne soient jamais interprétés comme du HTML

const topicListEl = document.getElementById("topic-list");
const archivedSectionEl = document.getElementById("archived-section");
const archivedListEl = document.getElementById("archived-list");
const statusMessageEl = document.getElementById("status-message");
const loginFormEl = document.getElementById("login-form");
const organizerActiveEl = document.getElementById("organizer-active");
const themeFilterEl = document.getElementById("theme-filter");

// Affiche un message annoncé aux lecteurs d'écran (type : "success" ou "error")
function showMessage(text, type) {
  statusMessageEl.textContent = text;
  statusMessageEl.className = "status-message status-" + type;
}

function createButton(text, ariaLabel, action, topicId, extraClass) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn " + extraClass;
  button.textContent = text;
  button.setAttribute("aria-label", ariaLabel);
  button.dataset.action = action;
  button.dataset.id = topicId;
  return button;
}

// Construit la carte d'un sujet avec ses boutons (vote et, pour l'orga, clôture et archivage)
function renderTopicItem(topic, votedIds, isOrganizer) {
  const item = document.createElement("li");
  item.className = "topic-card";
  item.id = topic.id;
  item.tabIndex = -1;

  const header = document.createElement("div");
  header.className = "topic-header";
  const title = document.createElement("h3");
  title.textContent = topic.title;
  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = topic.theme;
  header.append(title, tag);

  const info = document.createElement("p");
  info.className = "topic-info";
  info.textContent =
    `${topic.votes} ${topic.votes === 1 ? "vote" : "votes"}` +
    (topic.status === "closed" ? " · vote clôturé" : "");

  const actions = document.createElement("div");
  actions.className = "topic-actions";

  if (isOrganizer) {
    if (topic.status === "open") {
      actions.append(
        createButton(
          "Clôturer le vote",
          `Clôturer le vote pour « ${topic.title} »`,
          "close",
          topic.id,
          "btn-secondary"
        )
      );
    }
    actions.append(
      createButton(
        "Archiver",
        `Archiver « ${topic.title} »`,
        "archive",
        topic.id,
        "btn-secondary"
      )
    );
  }

  const body = document.createElement("div");
  body.className = "topic-body";
  body.append(header, info, actions);
  item.append(body, createVoteButton(topic, votedIds));
  return item;
}

// Gros bouton de vote, à droite de la carte : flèche (ou coche) et nombre de votes
function createVoteButton(topic, votedIds) {
  const hasVoted = votedIds.includes(topic.id);
  const isClosed = topic.status === "closed" || topic.archived;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "vote-button";
  button.dataset.action = "vote";
  button.dataset.id = topic.id;
  button.disabled = hasVoted || isClosed;
  if (hasVoted) {
    button.classList.add("is-voted");
  }
  if (isClosed) {
    button.classList.add("is-closed");
  }

  const symbol = document.createElement("span");
  symbol.className = "vote-symbol";
  symbol.setAttribute("aria-hidden", "true");
  symbol.textContent = hasVoted ? "✓" : isClosed ? "—" : "▲";
  const count = document.createElement("span");
  count.className = "vote-count";
  count.textContent = String(topic.votes);
  button.append(symbol, count);

  const prefix = hasVoted
    ? "Déjà voté pour"
    : isClosed
      ? "Vote clôturé pour"
      : "Voter pour";
  button.setAttribute(
    "aria-label",
    `${prefix} « ${topic.title} » (${pluralVotes(topic.votes)})`
  );
  return button;
}

// Renvoie « 1 vote » ou « 3 votes »
function pluralVotes(count) {
  return `${count} ${count === 1 ? "vote" : "votes"}`;
}

// Affiche les chips de thème ; le thème courant a aria-pressed="true"
function renderThemeFilter(currentTheme) {
  themeFilterEl.replaceChildren();
  [ALL_THEMES_LABEL, ...THEMES].forEach((theme) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = theme;
    chip.dataset.theme = theme;
    chip.setAttribute("aria-pressed", String(theme === currentTheme));
    themeFilterEl.append(chip);
  });
}

function renderTopics(topics, votedIds, isOrganizer, emptyText) {
  topicListEl.replaceChildren();
  if (topics.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = emptyText;
    topicListEl.append(empty);
    return;
  }
  topics.forEach((topic) => {
    topicListEl.append(renderTopicItem(topic, votedIds, isOrganizer));
  });
}

function renderArchived(archivedTopics, isOrganizer) {
  archivedListEl.replaceChildren();
  archivedSectionEl.hidden = archivedTopics.length === 0;
  archivedTopics.forEach((topic) => {
    const item = document.createElement("li");
    item.textContent = `${topic.title} (${pluralVotes(topic.votes)})`;
    if (isOrganizer) {
      item.append(
        " ",
        createButton(
          "Restaurer",
          `Restaurer « ${topic.title} »`,
          "restore",
          topic.id,
          "btn-secondary"
        )
      );
    }
    archivedListEl.append(item);
  });
}

// Affiche soit le formulaire de connexion, soit l'état « mode actif »
function renderOrganizerPanel(isOrganizer) {
  loginFormEl.hidden = isOrganizer;
  organizerActiveEl.hidden = !isOrganizer;
}

// Redessine toute la page à partir de l'état courant
function renderPage(topics, votedIds, isOrganizer, currentTheme) {
  const openTopics = topics.filter(
    (topic) =>
      !topic.archived &&
      (currentTheme === ALL_THEMES_LABEL || topic.theme === currentTheme)
  );
  const archivedTopics = topics.filter((topic) => topic.archived);
  renderThemeFilter(currentTheme);
  const emptyText =
    currentTheme === ALL_THEMES_LABEL
      ? "Aucun sujet pour le moment."
      : "Aucun sujet ne correspond à ce thème.";
  renderTopics(sortByVotes(openTopics), votedIds, isOrganizer, emptyText);
  renderArchived(archivedTopics, isOrganizer);
  renderOrganizerPanel(isOrganizer);
}
