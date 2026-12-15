// US5 : filtrer les sujets par thème
const { test, expect } = require('@playwright/test');
const { ouvrir, connecter, carte, lireCartes, estTriee } = require('./helpers');

test.describe('US5 : filtrer par thème', () => {
  test.beforeEach(async ({ page }) => ouvrir(page));

  test('un filtre n\'affiche que les sujets du thème choisi', async ({ page }) => {
    await page.click('#theme-filter [data-theme="test"]');
    const cartes = await lireCartes(page);
    expect(cartes.length).toBeGreaterThan(0);
    expect(cartes.every((c) => c.theme === 'test')).toBe(true);
  });

  test('revenir à « Tous » affiche la liste complète, triée', async ({ page }) => {
    await page.click('#theme-filter [data-theme="test"]');
    await page.click('#theme-filter [data-theme="Tous"]');
    const cartes = await lireCartes(page);
    expect(cartes).toHaveLength(8);
    expect(estTriee(cartes)).toBe(true);
  });

  test('un thème sans sujet affiche le message « aucun sujet ne correspond à ce thème »', async ({ page }) => {
    await connecter(page, 'meetup2026');
    await carte(page, 'Modèles open source').locator('button[data-action="archive"]').click();
    await page.click('#theme-filter [data-theme="dev"]');
    await expect(page.locator('#topic-list .empty')).toContainText(/aucun sujet ne correspond à ce thème/i);
  });
});
