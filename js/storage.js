// Accès au localStorage : seul fichier qui lit et écrit les données du navigateur

const TOPICS_KEY = "meetupvote.topics";
const VOTED_KEY = "meetupvote.voted";

// Renvoie la liste des sujets, ou null si rien n'est enregistré (ou si les données sont illisibles)
function loadTopics() {
  const raw = localStorage.getItem(TOPICS_KEY);
  if (raw === null) {
    return null;
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
}

function saveTopics(topics) {
  localStorage.setItem(TOPICS_KEY, JSON.stringify(topics));
}

// Identifiants des sujets pour lesquels cet appareil a déjà voté
function loadVotedIds() {
  const raw = localStorage.getItem(VOTED_KEY);
  if (raw === null) {
    return [];
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    return [];
  }
}

function saveVotedIds(ids) {
  localStorage.setItem(VOTED_KEY, JSON.stringify(ids));
}
