// Règles métier de MeetupVote, sans accès au DOM

// Crée un sujet à partir de la saisie. Renvoie { topic } ou { error }.
function buildTopic(rawTitle, theme, rawAuthor) {
  const title = rawTitle.trim();
  const author = (rawAuthor || "").trim();
  if (title === "") {
    return { error: "Le titre est obligatoire." };
  }
  if (title.length > TITLE_MAX_LENGTH) {
    return { error: `Le titre ne doit pas dépasser ${TITLE_MAX_LENGTH} caractères.` };
  }
  if (author.length > AUTHOR_MAX_LENGTH) {
    return { error: `Le nom d'auteur ne doit pas dépasser ${AUTHOR_MAX_LENGTH} caractères.`, field: "author" };
  }
  if (!THEMES.includes(theme)) {
    return { error: "Choisis un thème dans la liste." };
  }
  const topic = {
    id: "topic-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7),
    title: title,
    author: author,
    theme: theme,
    createdAt: new Date().toISOString(),
    votes: 0,
    status: "open",
    archived: false,
  };
  return { topic: topic };
}

// Renvoie le message d'erreur si le vote est impossible, sinon null
function getVoteError(topic, votedIds) {
  if (topic.archived || topic.status === "closed") {
    return "Le vote de ce sujet est clôturé.";
  }
  if (votedIds.includes(topic.id)) {
    return "Tu as déjà voté pour ce sujet sur cet appareil.";
  }
  return null;
}

// Renvoie une nouvelle liste : la liste d'origine n'est jamais modifiée
function addVote(topics, topicId) {
  return topics.map((topic) =>
    topic.id === topicId ? { ...topic, votes: topic.votes + 1 } : topic
  );
}

// Renvoie une nouvelle liste où le sujet porte les changements donnés
function updateTopic(topics, topicId, changes) {
  return topics.map((topic) =>
    topic.id === topicId ? { ...topic, ...changes } : topic
  );
}

// Trie du plus voté au moins voté ; à égalité, par ordre alphabétique
function sortByVotes(topics) {
  return [...topics].sort(
    (a, b) => b.votes - a.votes || a.title.localeCompare(b.title, "fr")
  );
}
