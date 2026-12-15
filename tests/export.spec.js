// Export CSV : bouton « Exporter », nom du fichier, colonnes et échappement des cellules
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const { ouvrir, ouvrirFormulaire } = require('./helpers');

// Télécharge le CSV en cliquant sur « Exporter » et renvoie son contenu et son nom
async function telechargerExport(page) {
  const [telechargement] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#export-button'),
  ]);
  const contenu = fs.readFileSync(await telechargement.path(), 'utf8');
  return { nom: telechargement.suggestedFilename(), contenu };
}

// Découpe le CSV en lignes, sans le BOM du début
function lignesCsv(contenu) {
  return contenu.replace(/^\uFEFF/, '').trimEnd().split('\r\n');
}

test.describe('Export CSV des sujets', () => {
  test.beforeEach(async ({ page }) => ouvrir(page));

  test('un bouton Exporter est présent sur la page d\'accueil', async ({ page }) => {
    await expect(page.locator('#export-button')).toHaveText('Exporter');
  });

  test('le fichier s\'appelle meetupvote-AAAA-MM-JJ.csv avec la date du jour', async ({ page }) => {
    const { nom } = await telechargerExport(page);
    const aujourdhui = new Date();
    const mois = String(aujourdhui.getMonth() + 1).padStart(2, '0');
    const jour = String(aujourdhui.getDate()).padStart(2, '0');
    expect(nom).toBe(`meetupvote-${aujourdhui.getFullYear()}-${mois}-${jour}.csv`);
  });

  test('le CSV a les colonnes titre, auteur, thème, nombre de votes et les sujets triés par votes', async ({ page }) => {
    const { contenu } = await telechargerExport(page);
    const lignes = lignesCsv(contenu);
    expect(lignes).toHaveLength(9);
    expect(lignes[0]).toBe('titre;auteur;thème;nombre de votes;date de proposition');
    expect(lignes[1]).toBe('Agents IA : faire coder un assistant qui teste son propre travail;;IA;12;');
    expect(lignes[8]).toBe('Préparer ses données pour le machine learning sans se noyer;;data;3;');
  });

  test('un sujet proposé avec un auteur est exporté avec son auteur', async ({ page }) => {
    await ouvrirFormulaire(page);
    await page.fill('#topic-title', 'Sujet test export');
    await page.fill('#topic-author', 'Léa');
    await page.selectOption('#topic-theme', 'UX');
    await page.click('#proposal-form button[type="submit"]');
    const { contenu } = await telechargerExport(page);
    const aujourdhui = new Date();
    const mois = String(aujourdhui.getMonth() + 1).padStart(2, '0');
    const jour = String(aujourdhui.getDate()).padStart(2, '0');
    expect(lignesCsv(contenu)).toContain(`Sujet test export;Léa;UX;0;${aujourdhui.getFullYear()}-${mois}-${jour}`);
  });

  test('virgules, guillemets et formules sont protégés dans le CSV', async ({ page }) => {
    await ouvrirFormulaire(page);
    await page.fill('#topic-title', 'Sujet, "piégé"');
    await page.selectOption('#topic-theme', 'IA');
    await page.click('#proposal-form button[type="submit"]');
    await ouvrirFormulaire(page);
    await page.fill('#topic-title', '=1+1');
    await page.selectOption('#topic-theme', 'IA');
    await page.click('#proposal-form button[type="submit"]');
    const { contenu } = await telechargerExport(page);
    const lignes = lignesCsv(contenu);
    expect(lignes.some((l) => l.startsWith('"Sujet, ""piégé""";;IA;0;'))).toBe(true);
    expect(lignes.some((l) => l.startsWith("'=1+1;;IA;0;"))).toBe(true);
  });

  test('un point-virgule dans un titre entraîne les guillemets', async ({ page }) => {
    await ouvrirFormulaire(page);
    await page.fill('#topic-title', 'Partie A; partie B');
    await page.selectOption('#topic-theme', 'dev');
    await page.click('#proposal-form button[type="submit"]');
    const { contenu } = await telechargerExport(page);
    expect(lignesCsv(contenu).some((l) => l.startsWith('"Partie A; partie B";;dev;0;'))).toBe(true);
  });

  test('un nom d\'auteur de plus de 60 caractères est refusé', async ({ page }) => {
    await ouvrirFormulaire(page);
    await page.fill('#topic-title', 'Sujet avec auteur trop long');
    await page.fill('#topic-author', 'a'.repeat(61));
    await page.selectOption('#topic-theme', 'IA');
    await page.click('#proposal-form button[type="submit"]');
    await expect(page.locator('#author-error')).toContainText('60 caractères');
    await expect(page.locator('#topic-list > li')).toHaveCount(8);
  });
});
