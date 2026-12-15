// US3 : tri des sujets par nombre de votes
const { test, expect } = require('@playwright/test');
const { ouvrir, proposer, carte, lireCartes, estTriee } = require('./helpers');

test.describe('US3 : trier par nombre de votes', () => {
  test.beforeEach(async ({ page }) => ouvrir(page));

  test('par défaut, les sujets vont du plus voté au moins voté', async ({ page }) => {
    expect(estTriee(await lireCartes(page))).toBe(true);
  });

  test('le classement est mis à jour après un vote', async ({ page }) => {
    await carte(page, 'Accessibilité des interfaces').locator('.vote-button').click();
    await expect(carte(page, 'Accessibilité des interfaces').locator('.vote-count')).toHaveText('5');
    expect(estTriee(await lireCartes(page))).toBe(true);
  });

  test('à égalité de votes, l\'ordre alphabétique est stable', async ({ page }) => {
    await proposer(page, 'Bbb égalité test', 'IA');
    await proposer(page, 'Aaa égalité test', 'IA');
    await expect(carte(page, 'Aaa égalité test')).toHaveCount(1);
    const avant = await lireCartes(page);
    expect(avant.findIndex((c) => c.titre === 'Aaa égalité test'))
      .toBeLessThan(avant.findIndex((c) => c.titre === 'Bbb égalité test'));

    await page.reload();
    await expect(carte(page, 'Aaa égalité test')).toHaveCount(1);
    expect((await lireCartes(page)).map((c) => c.titre)).toEqual(avant.map((c) => c.titre));
  });
});
