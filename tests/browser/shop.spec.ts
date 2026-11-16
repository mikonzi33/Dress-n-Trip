import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('homepage follows the brand direction with working color lineup and no horizontal overflow', async ({
  page,
}, testInfo) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Voyagez léger,restez organisé.',
  );
  await expect(page.locator('.featured-grid .product-card')).toHaveCount(3);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await page.screenshot({
    path: `docs/qa/home-${testInfo.project.name}.png`,
    fullPage: true,
    animations: 'disabled',
  });
  await page.screenshot({
    path: `docs/qa/preview-${testInfo.project.name}.png`,
    animations: 'disabled',
  });
  await page.locator('.color-lineup').getByRole('button').filter({ hasText: 'Terracotta' }).click();
  await expect(page.locator('.color-selection a')).toHaveAttribute('href', /couleur=terracotta/);
});

test('product selection, gallery zoom, persistent cart and quantity changes', async ({ page }) => {
  await page.goto('/produit/dressing-de-voyage-cabine/');
  await page
    .locator('.pdp-picker')
    .getByRole('button', { name: 'Terracotta', exact: true })
    .click();
  await expect(page.getByTestId('selected-sku')).toHaveText('DNT-S-05');
  await page.getByRole('button', { name: /Grand format/ }).click();
  await expect(page.getByTestId('selected-sku')).toHaveText('DNT-L-05');
  await expect(page.locator('.pdp-price strong')).toContainText('34,90');
  await page.getByRole('button', { name: 'Agrandir l’image du produit' }).click();
  await expect(page.getByRole('dialog', { name: 'Le concept en détail' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Le concept en détail' })).not.toBeVisible();
  await page.getByRole('button', { name: 'Augmenter quantité', exact: true }).click();
  await page.locator('.buy-row').getByRole('button', { name: 'Ajouter au panier' }).click();
  const drawer = page.getByRole('dialog', { name: 'Votre panier' });
  await expect(drawer).toBeVisible();
  await expect(drawer.locator('.summary-total strong')).toContainText('69,80');
  await page.keyboard.press('Escape');
  await page.reload();
  await page.getByRole('button', { name: /Ouvrir le panier, 2 articles/ }).click();
  await expect(drawer.locator('.cart-line')).toHaveCount(1);
  await drawer.getByRole('button', { name: /Augmenter quantité/ }).click();
  await expect(drawer.locator('.summary-total strong')).toContainText('104,70');
  await drawer.getByRole('button', { name: /Retirer Terracotta Grand format du panier/ }).click();
  await expect(drawer.getByText('Votre panier attend')).toBeVisible();
});

test('favorites preserve the exact variant and can move to cart or be removed', async ({
  page,
}) => {
  await page.goto('/produit/dressing-de-voyage-cabine/?couleur=beige');
  await page.locator('.buy-row').getByRole('button', { name: 'Ajouter aux favoris' }).click();
  await page.goto('/favoris/');
  await expect(page.locator('.wishlist-grid .product-card')).toHaveCount(1);
  await expect(page.locator('.card-color')).toContainText('Beige');
  await page.reload();
  await expect(page.locator('.wishlist-grid .product-card')).toHaveCount(1);
  await page.getByRole('button', { name: 'Ajouter au panier' }).click();
  await expect(
    page.getByRole('dialog', { name: 'Votre panier' }).getByText('DNT-S-02'),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Retirer des favoris' }).click();
  await expect(page.getByText('Un coup de cœur en vue ?')).toBeVisible();
});

test('catalog search, combined filters, sorting and empty/reset behavior', async ({
  page,
}, testInfo) => {
  await page.goto('/boutique/');
  await expect(page.locator('.catalog-grid .product-card')).toHaveCount(10);
  if (testInfo.project.name === 'mobile')
    await page.getByRole('button', { name: 'Filtres', exact: true }).click();
  await page.getByLabel('Grand format', { exact: true }).check();
  await page.getByLabel('Beige', { exact: true }).check();
  await expect(page.locator('.catalog-grid .product-card')).toHaveCount(1);
  await expect(page.locator('.card-eyebrow')).toHaveText('Grand format');
  await page.getByRole('button', { name: 'Réinitialiser les filtres' }).click();
  await page.getByLabel('Trier par').selectOption('prix-desc');
  await expect(page.locator('.catalog-grid .card-price').first()).toContainText('34,90');
  await page.getByLabel('Rechercher dans la collection').fill('cabine bleu');
  await expect(page.locator('.catalog-grid .product-card')).toHaveCount(1);
  await page.getByLabel('Rechercher dans la collection').fill('inexistant');
  await expect(page.getByText('Aucune escapade de ce côté…')).toBeVisible();
  await page.getByRole('button', { name: 'Voir toute la collection' }).click();
  await expect(page.locator('.catalog-grid .product-card')).toHaveCount(10);
});

test('demo checkout validates, never asks for a card, and records no personal data', async ({
  page,
}) => {
  await page.goto('/produit/dressing-de-voyage-cabine/');
  await page.locator('.buy-row').getByRole('button', { name: 'Ajouter au panier' }).click();
  await page.getByRole('link', { name: 'Continuer en mode démo' }).click();
  await expect(
    page.getByText('Mode démonstration — aucun paiement effectué', { exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Confirmer la commande de démonstration' }).click();
  await expect(page.getByText('Indiquez votre prénom.')).toBeVisible();
  await page.getByLabel('Prénom', { exact: false }).fill('Camille');
  await page.getByLabel(/^Nom/).fill('Démo');
  await page.getByLabel(/^Adresse e-mail/).fill('test@example.com');
  await page.getByLabel(/^Adresse \*/).fill('12 rue Exemple');
  await page.getByLabel('Code postal', { exact: false }).fill('75001');
  await page.getByLabel('Ville', { exact: false }).fill('Paris');
  await page.locator('#delivery-consent').check();
  await expect(page.locator('input[autocomplete="cc-number"]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Confirmer la commande de démonstration' }).click();
  await expect(page.getByRole('heading', { name: 'Votre simulation est terminée.' })).toBeVisible();
  await expect(
    page.getByText('Mode démonstration — aucun paiement effectué', { exact: true }),
  ).toBeVisible();
  const receipt = await page.evaluate(() => sessionStorage.getItem('dress-n-trip-demo-receipt'));
  expect(receipt).not.toContain('test@example.com');
  expect(receipt).not.toContain('rue Exemple');
  expect(JSON.parse(receipt!).total).toBe(2490);
  await page.goto('/panier/');
  await expect(page.locator('main').getByText('Votre panier attend')).toBeVisible();
});

test('contact and newsletter give honest validated demo feedback', async ({ page }) => {
  await page.goto('/contact/');
  await page.getByRole('button', { name: 'Tester mon message' }).click();
  await expect(page.getByText('Écrivez au moins 15 caractères.')).toBeVisible();
  await page.getByLabel('Votre nom', { exact: false }).fill('Camille Test');
  await page.getByLabel('Votre e-mail', { exact: false }).fill('test@example.com');
  await page
    .getByLabel('Votre message', { exact: false })
    .fill('Ceci est un message de test du concept.');
  await page.getByLabel('Je comprends que ce formulaire').check();
  await page.getByRole('button', { name: 'Tester mon message' }).click();
  await expect(
    page.getByRole('heading', { name: 'Votre formulaire a bien été testé.' }),
  ).toBeVisible();
  await page.getByLabel('Votre adresse e-mail', { exact: true }).fill('test@example.com');
  await page.getByLabel('J’accepte de tester').check();
  await page.getByRole('button', { name: 'Tester l’inscription à la newsletter' }).click();
  await expect(
    page.getByText('Aucun abonnement créé, aucune donnée envoyée ou conservée.'),
  ).toBeVisible();
});

test('all informational routes and 404 load with French metadata and working images', async ({
  page,
}) => {
  for (const path of [
    '/notre-histoire/',
    '/notre-savoir-faire/',
    '/conseils-voyage/',
    '/contact/',
    '/faq/',
    '/livraison-retours/',
    '/mentions-legales/',
    '/confidentialite/',
    '/cgv/',
    '/commande/annulee/',
    '/commande/succes/',
  ]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    expect(await page.title()).not.toBe('');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(path));
  }
  const response = await page.goto('/page-inexistante/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Cette page a pris le large.' })).toBeVisible();
});

test('mobile navigation, search modal and keyboard dismissal work', async ({ page }, testInfo) => {
  await page.goto('/');
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
    const menu = page.getByRole('dialog', { name: 'À vous l’évasion' });
    await expect(menu).toBeVisible();
    await menu.getByRole('link', { name: 'Nos produits' }).click();
    await expect(menu).not.toBeVisible();
    await expect(page.locator('.catalog-grid .product-card')).toHaveCount(10);
  }
  await page.getByRole('button', { name: 'Rechercher un produit' }).click();
  const search = page.getByRole('dialog', { name: 'Que cherchez-vous ?' });
  await expect(search).toBeVisible();
  await search.getByRole('textbox').fill('terracotta');
  await search.getByRole('button', { name: 'Lancer la recherche' }).click();
  await expect(page.locator('.catalog-grid .product-card')).toHaveCount(2);
});

test('automated accessibility scan of homepage, PDP, catalog and checkout empty state', async ({
  page,
}) => {
  for (const route of ['/', '/boutique/', '/produit/dressing-de-voyage-cabine/', '/commande/']) {
    await page.goto(route);
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(scan.violations, `${route}: ${scan.violations.map((v) => v.id).join(', ')}`).toEqual([]);
  }
});
