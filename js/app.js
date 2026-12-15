// Point d'entrée de MeetupVote : charge les données, branche les événements et affiche la page

let topics = [];
let votedIds = [];
let isOrganizer = false;
let currentTheme = ALL_THEMES_LABEL;

// Sauvegarde, redessine, puis place le focus sur une carte (ou sur le message si la carte a disparu)
function saveAndRender(focusTopicId) {
  saveTopics(topics);
  renderPage(topics, votedIds, isOrganizer, currentTheme);
  const card = focusTopicId ? document.getElementById(focusTopicId) : null;
  if (card) {
    card.focus();
  } else {
    statusMessageEl.focus();
  }
}

function handleProposal(event) {
  event.preventDefault();
  const titleInput = document.getElementById("topic-title");
  const authorInput = document.getElementById("topic-author");
  const themeSelect = document.getElementById("topic-theme");
  const errorEl = document.getElementById("title-error");
  const authorErrorEl = document.getElementById("author-error");

  const result = buildTopic(titleInput.value, themeSelect.value, authorInput.value);
  if (result.error) {
    showMessage(result.error, "error");
    if (result.field === "author") {
      authorErrorEl.textContent = result.error;
      authorErrorEl.hidden = false;
      authorInput.setAttribute("aria-invalid", "true");
      authorInput.focus();
      return;
    }
    errorEl.textContent = result.error;
    errorEl.hidden = false;
    authorErrorEl.hidden = true;
    authorInput.removeAttribute("aria-invalid");
    titleInput.setAttribute("aria-invalid", "true");
    titleInput.focus();
    return;
  }

  topics = [result.topic, ...topics];
  titleInput.value = "";
  authorInput.value = "";
  titleInput.removeAttribute("aria-invalid");
  authorInput.removeAttribute("aria-invalid");
  errorEl.hidden = true;
  authorErrorEl.hidden = true;
  saveAndRender();
  showMessage(`Sujet « ${result.topic.title} » ajouté.`, "success");
  titleInput.focus();
}

// Télécharge tous les sujets (y compris archivés et clôturés) au format CSV
function handleExport() {
  const nomFichier = nomFichierExport(new Date());
  telechargerCsv(construireCsv(topics), nomFichier);
  showMessage(`Export téléchargé : ${nomFichier}.`, "success");
}

// Gère les clics sur les boutons de la liste (délégation d'événement)
function handleTopicAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }
  const topicId = button.dataset.id;
  const topic = topics.find((item) => item.id === topicId);
  if (!topic) {
    return;
  }

  if (button.dataset.action === "vote") {
    const error = getVoteError(topic, votedIds);
    if (error) {
      showMessage(error, "error");
      return;
    }
    topics = addVote(topics, topicId);
    votedIds = [...votedIds, topicId];
    saveVotedIds(votedIds);
    saveAndRender(topicId);
    document.getElementById(topicId).querySelector(".vote-button").classList.add("vote-pop");
    showMessage(`Vote enregistré pour « ${topic.title} ».`, "success");
  } else if (button.dataset.action === "close") {
    topics = updateTopic(topics, topicId, { status: "closed" });
    saveAndRender(topicId);
    showMessage(`Vote clôturé pour « ${topic.title} ».`, "success");
  } else if (button.dataset.action === "archive") {
    topics = updateTopic(topics, topicId, { archived: true });
    saveAndRender();
    showMessage(`Sujet « ${topic.title} » archivé.`, "success");
  } else if (button.dataset.action === "restore") {
    topics = updateTopic(topics, topicId, { archived: false });
    saveAndRender(topicId);
    showMessage(`Sujet « ${topic.title} » restauré.`, "success");
  }
}

function handleLogin(event) {
  event.preventDefault();
  const codeInput = document.getElementById("organizer-code");
  if (codeInput.value !== ORGANIZER_CODE) {
    codeInput.setAttribute("aria-invalid", "true");
    showMessage("Code incorrect.", "error");
    codeInput.focus();
    return;
  }
  codeInput.removeAttribute("aria-invalid");
  isOrganizer = true;
  codeInput.value = "";
  renderPage(topics, votedIds, isOrganizer, currentTheme);
  showMessage("Mode organisatrice activé.", "success");
  document.getElementById("logout-button").focus();
}

function handleLogout() {
  isOrganizer = false;
  renderPage(topics, votedIds, isOrganizer, currentTheme);
  showMessage("Mode organisatrice désactivé.", "success");
  document.getElementById("organizer-code").focus();
}

function handleThemeFilter(event) {
  const chip = event.target.closest("button[data-theme]");
  if (!chip) {
    return;
  }
  currentTheme = chip.dataset.theme;
  renderPage(topics, votedIds, isOrganizer, currentTheme);
  themeFilterEl.querySelector(`[data-theme="${currentTheme}"]`).focus();
}

// Affiche ou masque le formulaire de proposition
function handleProposalToggle() {
  const section = document.getElementById("proposal-section");
  const toggle = document.getElementById("toggle-proposal");
  section.hidden = !section.hidden;
  toggle.setAttribute("aria-expanded", String(!section.hidden));
  if (!section.hidden) {
    document.getElementById("topic-title").focus();
  }
}

function fillThemeSelect() {
  const themeSelect = document.getElementById("topic-theme");
  THEMES.forEach((theme) => {
    const option = document.createElement("option");
    option.value = theme;
    option.textContent = theme;
    themeSelect.append(option);
  });
}

function init() {
  topics = loadTopics();
  if (topics === null) {
    topics = DEMO_TOPICS.map((topic) => ({ ...topic }));
    saveTopics(topics);
  }
  votedIds = loadVotedIds();

  fillThemeSelect();
  document.getElementById("proposal-form").addEventListener("submit", handleProposal);
  document.getElementById("toggle-proposal").addEventListener("click", handleProposalToggle);
  document.getElementById("export-button").addEventListener("click", handleExport);
  themeFilterEl.addEventListener("click", handleThemeFilter);
  topicListEl.addEventListener("click", handleTopicAction);
  archivedListEl.addEventListener("click", handleTopicAction);
  loginFormEl.addEventListener("submit", handleLogin);
  document.getElementById("logout-button").addEventListener("click", handleLogout);

  renderPage(topics, votedIds, isOrganizer, currentTheme);
}

init();
