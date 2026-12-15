// US1 : proposer un sujet, et cas limites de saisie
const { test, expect } = require('@playwright/test');
const { ouvrir, ouvrirFormulaire, proposer, carte, lireCartes } = require('./helpers');

test.describe('US1 : proposer un sujet', () => {
  test.beforeEach(async ({ page }) => ouvrir(page));

  test('une proposition valide apparaît dans la liste', async ({ page }) => {
    await proposer(page, 'Test exploratoire valide', 'test');
    await expect(page.locator('#status-message')).toContainText('ajouté');
    await expect(carte(page, 'Test exploratoire valide')).toHaveCount(1);
    await expect(carte(page, 'Test exploratoire valide').locator('.tag')).toHaveText('test');
  });

  test('un titre vide est refusé sans créer de sujet', async ({ page }) => {
    const avant = (await lireCartes(page)).length;
    await proposer(page, '', 'IA');
    await expect(page.locator('#title-error')).toHaveText('Le titre est obligatoire.');
    expect(await lireCartes(page)).toHaveLength(avant);
  });

  test('un titre composé uniquement d\'espaces est refusé', async ({ page }) => {
    const avant = (await lireCartes(page)).length;
    await proposer(page, '     ', 'IA');
    await expect(page.locator('#title-error')).toHaveText('Le titre est obligatoire.');
    expect(await lireCartes(page)).toHaveLength(avant);
  });

  test('la proposition ne demande aucun compte', async ({ page }) => {
    const champs = await page.$$eval('input, select, textarea', (els) => els.map((e) => e.id || e.name));
    expect(champs.filter((c) => /mail|pseudo|login|user|nom|compte/i.test(c))).toEqual([]);
    await proposer(page, 'Sans compte', 'IA');
    await expect(carte(page, 'Sans compte')).toHaveCount(1);
  });

  test('les emojis sont conservés à l\'affichage', async ({ page }) => {
    const titre = '🚀 IA & écologie 🌱 ✅ — test';
    await proposer(page, titre, 'IA');
    await expect(page.locator('#topic-list h3', { hasText: '🚀 IA' })).toHaveText(titre);
  });

  test('un titre de 120 caractères est accepté', async ({ page }) => {
    await proposer(page, 'a'.repeat(120), 'IA');
    await expect(carte(page, 'aaaa')).toHaveCount(1);
  });

  test('un titre de 300 caractères est refusé avec un message clair', async ({ page }) => {
    await ouvrirFormulaire(page);
    await page.fill('#topic-title', 'a'.repeat(300));
    await page.selectOption('#topic-theme', 'IA');
    await page.click('#proposal-form button[type="submit"]');
    await expect(page.locator('#title-error')).toContainText('120 caractères');
    await expect(page.locator('#topic-list > li')).toHaveCount(8);
  });

  test('un titre trop long forcé dans le champ est refusé', async ({ page }) => {
    await ouvrirFormulaire(page);
    await page.evaluate(() => document.getElementById('topic-title').removeAttribute('maxlength'));
    await proposer(page, 'b'.repeat(300), 'IA');
    await expect(page.locator('#title-error')).toContainText('120 caractères');
    await expect(page.locator('#topic-list > li')).toHaveCount(8);
  });

  test('un script dans le titre est affiché comme texte et ne s\'exécute pas', async ({ page }) => {
    const dialogues = [];
    page.on('dialog', (d) => {
      dialogues.push(d.message());
      d.dismiss();
    });
    const titre = '<script>alert(1)</script>';
    await proposer(page, titre, 'dev');
    await expect(page.locator('#topic-list h3', { hasText: 'alert(1)' })).toHaveText(titre);
    await expect(page.locator('#topic-list script')).toHaveCount(0);
    expect(dialogues).toEqual([]);
  });
});
