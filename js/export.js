// Export CSV de MeetupVote : sujets, auteur, thème et nombre de votes

const CSV_HEADER = ["titre", "auteur", "thème", "nombre de votes", "date de proposition"];

// Renvoie une date au format AAAA-MM-JJ, ou "" si la date est absente (sujets de démo)
function formaterDate(date) {
  const annee = date.getFullYear();
  const mois = String(date.getMonth() + 1).padStart(2, "0");
  const jour = String(date.getDate()).padStart(2, "0");
  return `${annee}-${mois}-${jour}`;
}

function dateProposition(topic) {
  return topic.createdAt ? formaterDate(new Date(topic.createdAt)) : "";
}

// Un tableur lit les cellules qui commencent par = + - @ comme des formules : on les neutralise
function protegerFormule(valeur) {
  return /^[=+\-@\t\r]/.test(valeur) ? "'" + valeur : valeur;
}

// Entoure la cellule de guillemets si besoin, et double les guillemets qu'elle contient
function echapperCellule(valeur) {
  const texte = protegerFormule(String(valeur));
  if (/[";\r\n]/.test(texte)) {
    return '"' + texte.replace(/"/g, '""') + '"';
  }
  return texte;
}

// Renvoie le contenu CSV : une ligne d'en-tête, puis un sujet par ligne, du plus voté au moins voté
function construireCsv(topics) {
  const lignes = [CSV_HEADER].concat(
    sortByVotes(topics).map((topic) => [
      topic.title,
      topic.author || "",
      topic.theme,
      topic.votes,
      dateProposition(topic),
    ])
  );
  // Le BOM (\uFEFF) au début permet à Excel de lire correctement les accents
  return "\uFEFF" + lignes.map((ligne) => ligne.map(echapperCellule).join(";")).join("\r\n") + "\r\n";
}

// Renvoie le nom du fichier, par exemple meetupvote-2026-12-15.csv
function nomFichierExport(date) {
  return `meetupvote-${formaterDate(date)}.csv`;
}

// Déclenche le téléchargement du fichier dans le navigateur
function telechargerCsv(contenu, nomFichier) {
  const blob = new Blob([contenu], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const lien = document.createElement("a");
  lien.href = url;
  lien.download = nomFichier;
  document.body.append(lien);
  lien.click();
  lien.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
