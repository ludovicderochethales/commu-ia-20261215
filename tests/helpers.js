// Outils communs aux tests de MeetupVote (ce fichier n'est pas un test)
const { expect } = require('@playwright/test');

// Ouvre l'appli avec les données de démo fraîches (8 sujets)
async function ouvrir(page) {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator('#topic-list > li')).toHaveCount(8);
}

// Ouvre le formulaire de proposition s'il est masqué
async function ouvrirFormulaire(page) {
  if (await page.locator('#proposal-section').isHidden()) {
    await page.click('#toggle-proposal');
  }
}

async function proposer(page, titre, theme) {
  await ouvrirFormulaire(page);
  await page.fill('#topic-title', titre);
  await page.selectOption('#topic-theme', theme);
  await page.click('#proposal-form button[type="submit"]');
}

// Localise la carte d'un sujet à partir d'une partie de son titre
function carte(page, titre) {
  return page.locator('#topic-list > li', { has: page.locator('h3', { hasText: titre }) });
}

async function connecter(page, code) {
  await page.fill('#organizer-code', code);
  await page.click('#login-form button[type="submit"]');
}

// Lit les cartes affichées dans l'ordre : titre, votes, thème
async function lireCartes(page) {
  return page.$$eval('#topic-list > li', (lis) =>
    lis.map((li) => ({
      titre: li.querySelector('h3').textContent,
      votes: Number(li.querySelector('.vote-count').textContent),
      theme: li.querySelector('.tag').textContent,
    }))
  );
}

// Vrai si la liste est triée du plus voté au moins voté, puis par titre
function estTriee(cartes) {
  return cartes.every(
    (x, i) =>
      i === 0 ||
      cartes[i - 1].votes > x.votes ||
      (cartes[i - 1].votes === x.votes &&
        cartes[i - 1].titre.localeCompare(x.titre, 'fr') <= 0)
  );
}

module.exports = { ouvrir, ouvrirFormulaire, proposer, carte, connecter, lireCartes, estTriee };
