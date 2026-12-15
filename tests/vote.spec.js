// US2 : voter anonymement, un seul vote par sujet et par personne
const { test, expect } = require('@playwright/test');
const { ouvrir, carte } = require('./helpers');

// Force un clic sur un bouton désactivé, comme le ferait un contournement du code
async function cliquerBoutonDesactive(page, id) {
  await page.evaluate((topicId) => {
    const bouton = document.querySelector(`#topic-list .vote-button[data-id="${topicId}"]`);
    bouton.disabled = false;
    bouton.click();
  }, id);
}

test.describe('US2 : voter pour un sujet', () => {
  test.beforeEach(async ({ page }) => ouvrir(page));

  test('un vote ajoute une voix sans afficher de nom', async ({ page }) => {
    await carte(page, 'Évaluer un LLM').locator('.vote-button').click();
    await expect(carte(page, 'Évaluer un LLM').locator('.vote-count')).toHaveText('6');
    const stocke = await page.evaluate(() => localStorage.getItem('meetupvote.voted'));
    expect(stocke).toContain('demo-6');
    await expect(page.locator('input[name*="name" i], input[name*="pseudo" i]')).toHaveCount(0);
  });

  test('un second vote sur le même sujet est impossible', async ({ page }) => {
    const bouton = carte(page, 'Évaluer un LLM').locator('.vote-button');
    await bouton.click();
    await expect(bouton).toBeDisabled();

    await bouton.click({ force: true, timeout: 2000 }).catch(() => {});
    await cliquerBoutonDesactive(page, 'demo-6');
    await expect(page.locator('#status-message')).toContainText('déjà voté');

    await expect(carte(page, 'Évaluer un LLM').locator('.vote-count')).toHaveText('6');
    await page.reload();
    await expect(carte(page, 'Évaluer un LLM').locator('.vote-button')).toBeDisabled();
    await expect(carte(page, 'Évaluer un LLM').locator('.vote-count')).toHaveText('6');
  });

  test('un double clic rapide ne compte qu\'un vote', async ({ page }) => {
    await carte(page, 'Modèles open source').locator('.vote-button').dblclick();
    await expect(carte(page, 'Modèles open source').locator('.vote-count')).toHaveText('9');
    await page.waitForTimeout(200);
    await expect(carte(page, 'Modèles open source').locator('.vote-count')).toHaveText('9');
  });
});
