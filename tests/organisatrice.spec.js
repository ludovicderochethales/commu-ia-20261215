// US4 : clôturer un vote, archiver et restaurer un sujet, espace organisatrice
const { test, expect } = require('@playwright/test');
const { ouvrir, connecter, carte } = require('./helpers');

test.describe('US4 : clôturer et archiver', () => {
  test.beforeEach(async ({ page }) => ouvrir(page));

  test('en mode membre, aucun bouton Clôturer ou Archiver', async ({ page }) => {
    await expect(page.locator('#topic-list button[data-action="close"]')).toHaveCount(0);
    await expect(page.locator('#topic-list button[data-action="archive"]')).toHaveCount(0);
  });

  test('un mauvais code est refusé et le champ est marqué invalide', async ({ page }) => {
    await connecter(page, 'mauvais');
    await expect(page.locator('#status-message')).toHaveText('Code incorrect.');
    await expect(page.locator('#organizer-code')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#topic-list button[data-action="archive"]')).toHaveCount(0);
  });

  test('le bon code affiche les actions de l\'organisatrice', async ({ page }) => {
    await connecter(page, 'meetup2026');
    await expect(page.locator('#topic-list button[data-action="archive"]').first()).toBeVisible();
  });

  test('une clôture bloque les votes et marque le sujet', async ({ page }) => {
    await connecter(page, 'meetup2026');
    await carte(page, 'Évaluer un LLM').locator('button[data-action="close"]').click();
    await expect(carte(page, 'Évaluer un LLM').locator('.topic-info')).toContainText('vote clôturé');
    await expect(carte(page, 'Évaluer un LLM').locator('.vote-button')).toBeDisabled();

    await page.evaluate(() => {
      const bouton = document.querySelector('#topic-list .vote-button[data-id="demo-6"]');
      bouton.disabled = false;
      bouton.click();
    });
    await expect(page.locator('#status-message')).toContainText('clôturé');
    await expect(carte(page, 'Évaluer un LLM').locator('.vote-count')).toHaveText('5');
  });

  test('un archivage retire le sujet de la liste principale', async ({ page }) => {
    await connecter(page, 'meetup2026');
    await carte(page, 'Tester une appli').locator('button[data-action="archive"]').click();
    await expect(carte(page, 'Tester une appli')).toHaveCount(0);
    await expect(page.locator('#archived-list li', { hasText: 'Tester une appli' })).toHaveCount(1);
  });

  test('un sujet archivé peut être restauré', async ({ page }) => {
    await connecter(page, 'meetup2026');
    await carte(page, 'Tester une appli').locator('button[data-action="archive"]').click();
    await page.locator('#archived-list li', { hasText: 'Tester une appli' })
      .locator('button[data-action="restore"]').click();
    await expect(carte(page, 'Tester une appli')).toHaveCount(1);
    await expect(page.locator('#archived-list li', { hasText: 'Tester une appli' })).toHaveCount(0);
  });
});
