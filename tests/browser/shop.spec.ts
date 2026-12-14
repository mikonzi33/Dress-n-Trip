import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PRODUCT_URL = '/produit/dressing-de-voyage-atelier/';
const CURRENT_SKU = 'DNT-AT-01';

async function prepareFullPageCapture(page: Page) {
  for (const image of await page.locator('main img').all()) {
    if (!(await image.isVisible())) continue;
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
      .toBe(true);
    await image.evaluate((img: HTMLImageElement) => img.decode());
  }
  await page.evaluate(async () => {
    await document.fonts.ready;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  });
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
}

test('homepage presents the new Atelier direction without horizontal overflow', async ({
  page,
}, testInfo) => {
  await page.goto('/');
  await expect(page.locator('.atelier-hero h1')).toHaveText(
    /On ne défait plus sa valise,\s*on l’installe\./,
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await page.waitForLoadState('networkidle');
  await expect(page.locator('.atelier-hero h1')).toBeVisible();
  await expect(page.locator('.atelier-hero-art img')).toBeVisible();
  await prepareFullPageCapture(page);
  await page.screenshot({
    path: `docs/qa/home-${testInfo.project.name}.png`,
    fullPage: true,
    animations: 'disabled',
  });
  await page.screenshot({
    path: `docs/qa/preview-${testInfo.project.name}.png`,
    animations: 'disabled',
  });
  await expect(
    page.locator('main a[href="/produit/dressing-de-voyage-atelier/"]').first(),
  ).toBeVisible();
  const details = page.getByRole('group', { name: 'Explorer les détails du concept' });
  await expect(page.locator('.atelier-detail-image img')).toHaveAttribute('src', /adjustment.webp/);
  await details.getByRole('button', { name: 'Un blocage à vis intérieur' }).click();
  await expect(page.locator('.atelier-detail-image img')).toHaveAttribute('src', /mechanism.webp/);
  await expect(details.locator('.detail-description')).toContainText('vis intérieures');
  await details.getByRole('button', { name: 'Des étagères réglables' }).press('Enter');
  await expect(page.locator('.atelier-detail-image img')).toHaveAttribute('src', /adjustment.webp/);
  await details.getByRole('button', { name: 'Une façade à clips' }).click();
  await expect(page.locator('.atelier-detail-image img')).toHaveAttribute('src', /open.webp/);
  await expect(details.locator('.detail-description')).toContainText(
    'L’étanchéité est un objectif à tester',
  );
  await details.getByRole('button', { name: 'Des bandes qui amortissent' }).click();
  await expect(page.locator('.atelier-detail-image img')).toHaveAttribute('src', /mechanism.webp/);
  await expect(details.locator('.detail-description')).toContainText('micro-déplacements');
});

test('project film plays on demand with an accessible text alternative', async ({ page }) => {
  const mediaRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().endsWith('/videos/dress-n-trip-presentation.mp4'))
      mediaRequests.push(request.url());
  });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const video = page.getByLabel('Film de présentation Dress’n Trip', { exact: true });
  await expect(video).toHaveAttribute('preload', 'none');
  await expect(video).toHaveAttribute('controls', '');
  expect(await video.evaluate((node: HTMLVideoElement) => node.autoplay)).toBe(false);
  expect(mediaRequests).toHaveLength(0);
  await video.scrollIntoViewIfNeeded();
  await page.getByText('Lire la description de la vidéo', { exact: true }).click();
  await expect(page.locator('.presentation-description')).toContainText('sans piste audio');
  await expect(page.locator('#presentation-context')).toContainText('objectifs à tester');
  await video.evaluate((node: HTMLVideoElement) => node.play());
  await expect
    .poll(() => video.evaluate((node: HTMLVideoElement) => node.currentTime))
    .toBeGreaterThan(0.1);
  expect(await video.evaluate((node: HTMLVideoElement) => node.duration)).toBeCloseTo(70, 0);
  await video.evaluate((node: HTMLVideoElement) => node.pause());
  const media = await page.request.get('/videos/dress-n-trip-presentation.mp4', {
    headers: { Range: 'bytes=0-2047' },
  });
  expect(media.status()).toBe(206);
  expect(media.headers()['content-type']).toContain('video/mp4');
  expect(media.headers()['content-range']).toMatch(/^bytes 0-2047\//);
});

test('project price and customer delivery conditions stay distinct from cost assumptions', async ({
  page,
}) => {
  await page.goto('/livraison-retours/');
  await expect(page.locator('main')).toContainText('coût logistique interne');
  await expect(page.locator('main')).toContainText('ne confirme pas une livraison offerte');
  await expect(page.locator('main')).toContainText('ne sont pas des délais de livraison client');
  await expect(page.locator('main')).toContainText('ne constitue pas une politique de retour');
  await page.goto(PRODUCT_URL);
  await expect(page.locator('.pdp-price')).toContainText('TTC');
  await page.locator('.buy-row').getByRole('button', { name: 'Ajouter au panier' }).click();
  const drawer = page.getByRole('dialog', { name: 'Votre panier' });
  await expect(drawer).toContainText('Les frais client et les délais réels restent à définir');
  await expect(drawer.locator('.summary-total strong')).toContainText('34,99');
});

test('current product gallery, persistent cart and quantities use the new price', async ({
  page,
}) => {
  await page.goto(PRODUCT_URL);
  await expect(page.getByTestId('selected-sku')).toHaveText(CURRENT_SKU);
  await expect(page.locator('.pdp-price strong')).toContainText('34,99');
  await expect(page.locator('.atelier-product-features')).toContainText('Deux étagères réglables');
  await page
    .getByRole('button', { name: 'Voir le dessin de référence fourni', exact: true })
    .click();
  await expect(page.locator('.product-gallery .gallery-badge')).toHaveText(
    'Dessin de référence fourni',
  );
  await expect(page.locator('.product-gallery .concept-caption')).toContainText(
    'n’est pas une photographie',
  );
  await page.getByRole('button', { name: 'Voir le concept ouvert', exact: true }).click();
  await expect(page.locator('.gallery-main img')).toHaveAttribute('src', /open.webp/);
  await expect(page.locator('.product-gallery .gallery-badge')).toHaveText(
    'Rendu du concept Atelier',
  );
  await page.getByRole('button', { name: 'Agrandir l’image du produit' }).click();
  await expect(page.getByRole('dialog', { name: 'Le concept en détail' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Le concept en détail' })).not.toBeVisible();
  await page.getByRole('button', { name: 'Augmenter quantité', exact: true }).click();
  await page.locator('.buy-row').getByRole('button', { name: 'Ajouter au panier' }).click();
  const drawer = page.getByRole('dialog', { name: 'Votre panier' });
  await expect(drawer).toBeVisible();
  await expect(drawer.locator('.summary-total strong')).toContainText('69,98');
  await page.keyboard.press('Escape');
  await page.reload();
  await page.getByRole('button', { name: /Ouvrir le panier, 2 articles/ }).click();
  await expect(drawer.locator('.cart-line')).toHaveCount(1);
  await expect(drawer.getByText(CURRENT_SKU, { exact: true })).toBeVisible();
  await drawer.getByRole('button', { name: /Augmenter quantité/ }).click();
  await expect(drawer.locator('.summary-total strong')).toContainText('104,97');
  await drawer.getByRole('button', { name: /Retirer .* du panier/ }).click();
  await expect(drawer.getByText('Votre panier attend')).toBeVisible();
});

test('legacy product URLs keep working and identify the current canonical product', async ({
  page,
}) => {
  for (const route of [
    '/produit/dressing-de-voyage-cabine/?couleur=beige',
    '/produit/dressing-de-voyage-grand-format/?couleur=terracotta',
  ]) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.getByTestId('selected-sku')).toHaveText(CURRENT_SKU);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /\/produit\/dressing-de-voyage-atelier\/$/,
    );
    await expect(page.locator('.pdp-price strong')).toContainText('34,99');
  }
});

test('finish selection survives refresh and keeps shelf previews separate from shopping data', async ({
  page,
}, testInfo) => {
  await page.goto(PRODUCT_URL);
  const darkCafe = page.getByRole('button', { name: 'Café foncé · Cuir vegan', exact: true });
  await darkCafe.click();
  await expect(page.getByTestId('selected-sku')).toHaveText('DNT-AT-CF');
  await expect(page.locator('.gallery-main img')).toHaveAttribute('src', /vegan-cafe.webp/);
  await expect(page.locator('.pdp-price strong')).toContainText('34,99');
  await expect(page).toHaveURL(/\?couleur=vegan-cafe$/);
  await page.reload();
  await expect(darkCafe).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('selected-sku')).toHaveText('DNT-AT-CF');
  await expect(page.locator('.gallery-main img')).toHaveAttribute('src', /vegan-cafe.webp/);

  const upperShelf = page.getByRole('slider', { name: 'Hauteur de l’étagère supérieure' });
  const lowerShelf = page.getByRole('slider', { name: 'Hauteur de l’étagère inférieure' });
  const upperBefore = Number(await upperShelf.inputValue());
  const lowerBefore = Number(await lowerShelf.inputValue());
  await upperShelf.press('ArrowUp');
  await expect(upperShelf).toHaveValue(String(upperBefore + 1));
  await expect(page.locator('#upper-shelf-position')).toHaveText(`${upperBefore + 1} %`);
  await expect(lowerShelf).toHaveValue(String(lowerBefore));
  await lowerShelf.press('ArrowDown');
  await expect(lowerShelf).toHaveValue(String(lowerBefore - 1));
  await expect(page.locator('#lower-shelf-position')).toHaveText(`${lowerBefore - 1} %`);
  await expect(upperShelf).toHaveValue(String(upperBefore + 1));
  await expect(page.getByTestId('selected-sku')).toHaveText('DNT-AT-CF');

  await prepareFullPageCapture(page);
  await expect(page.locator('.gallery-main img')).toHaveAttribute('src', /vegan-cafe.webp/);
  await page.screenshot({
    path: `docs/qa/product-${testInfo.project.name}.png`,
    fullPage: true,
    animations: 'disabled',
  });

  await page.locator('.buy-row').getByRole('button', { name: 'Ajouter aux favoris' }).click();
  await page.locator('.buy-row').getByRole('button', { name: 'Ajouter au panier' }).click();
  const drawer = page.getByRole('dialog', { name: 'Votre panier' });
  await expect(drawer.getByText('DNT-AT-CF', { exact: true })).toBeVisible();
  await expect(drawer.locator('.cart-line-info p')).toContainText('Café foncé');
  await expect(drawer.locator('.cart-image')).toHaveAttribute('src', /vegan-cafe.webp/);
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('dress-n-trip-shop-v1')!),
  );
  expect(saved.state.cart).toEqual([{ sku: 'DNT-AT-CF', quantity: 1 }]);
  expect(saved.state.favorites).toEqual(['DNT-AT-CF']);
  await page.keyboard.press('Escape');
  await page.goto('/favoris/');
  await expect(page.locator('.wishlist-grid .product-card')).toHaveCount(1);
  await expect(page.locator('.wishlist-grid .card-color')).toContainText('Café foncé');
  await expect(page.locator('.wishlist-grid .card-title')).toHaveAttribute(
    'href',
    /\?couleur=vegan-cafe$/,
  );
});

test('favorites persist the current configuration and allow cart transfer and removal', async ({
  page,
}) => {
  await page.goto(PRODUCT_URL);
  await page.locator('.buy-row').getByRole('button', { name: 'Ajouter aux favoris' }).click();
  await page.goto('/favoris/');
  await expect(page.locator('.wishlist-grid .product-card')).toHaveCount(1);
  await expect(page.locator('.card-color')).toContainText(/Ivoire.*taupe/);
  await page.reload();
  await expect(page.locator('.wishlist-grid .product-card')).toHaveCount(1);
  await page.getByRole('button', { name: 'Ajouter au panier' }).click();
  await expect(
    page.getByRole('dialog', { name: 'Votre panier' }).getByText(CURRENT_SKU, { exact: true }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Retirer des favoris' }).click();
  await expect(page.getByText('Un coup de cœur en vue ?')).toBeVisible();
});

test('catalogue search, current model filters, sorting and reset remain functional', async ({
  page,
}, testInfo) => {
  await page.goto('/boutique/');
  await expect(page.locator('.catalog-grid .product-card')).toHaveCount(4);
  if (testInfo.project.name === 'mobile')
    await page.getByRole('button', { name: 'Filtres', exact: true }).click();
  await page.getByLabel('Modèle Atelier', { exact: true }).check();
  await page.getByLabel('Ivoire & taupe', { exact: true }).check();
  await expect(page.locator('.catalog-grid .product-card')).toHaveCount(1);
  await page.getByRole('button', { name: 'Réinitialiser les filtres' }).click();
  await page.getByLabel('Trier par').selectOption('prix-desc');
  await expect(page.locator('.catalog-grid .card-price').first()).toContainText('34,99');
  await page.getByLabel('Rechercher dans la collection').fill('atelier taupe');
  await expect(page.locator('.catalog-grid .product-card')).toHaveCount(1);
  await page.getByLabel('Rechercher dans la collection').fill('inexistant');
  await expect(page.getByText('Aucune escapade de ce côté…')).toBeVisible();
  await page.getByRole('button', { name: 'Voir toute la collection' }).click();
  await expect(page.locator('.catalog-grid .product-card')).toHaveCount(4);
  await page.getByLabel('Catégorie', { exact: true }).selectOption('accessoires');
  await expect(page.locator('.catalog-grid .product-card')).toHaveCount(0);
  await page.getByRole('button', { name: 'Voir toute la collection' }).click();
  await expect(page.locator('.catalog-grid .product-card')).toHaveCount(4);
});

test('retired saved selections are removed with a clear product-update notification', async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'dress-n-trip-shop-v1',
      JSON.stringify({
        state: {
          cart: [
            { sku: 'DNT-S-01', quantity: 2 },
            { sku: 'DNT-L-05', quantity: 1 },
          ],
          favorites: ['DNT-S-02'],
        },
        version: 0,
      }),
    );
  });
  await page.goto('/panier/');
  await expect(page.locator('.toast')).toContainText('Le produit a évolué');
  await expect(page.locator('main').getByText('Votre panier attend')).toBeVisible();
  await expect(page.locator('.cart-line')).toHaveCount(0);
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('dress-n-trip-shop-v1')!),
  );
  expect(saved.state.cart).toEqual([]);
  expect(saved.state.favorites).toEqual([]);
});

test('demo checkout validates and records the new total without personal data', async ({
  page,
}) => {
  await page.goto(PRODUCT_URL);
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
  expect(JSON.parse(receipt!).total).toBe(3499);
  expect(JSON.parse(receipt!).items).toEqual([{ sku: CURRENT_SKU, quantity: 1 }]);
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

test('all informational routes and 404 load with French metadata', async ({ page }) => {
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

test('mobile navigation and the global search find the current model', async ({
  page,
}, testInfo) => {
  await page.goto('/');
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
    const menu = page.getByRole('dialog', { name: 'À vous l’évasion' });
    await expect(menu).toBeVisible();
    await menu.getByRole('link', { name: 'Nos produits' }).click();
    await expect(menu).not.toBeVisible();
    await expect(page.locator('.catalog-grid .product-card')).toHaveCount(4);
  }
  await page.getByRole('button', { name: 'Rechercher un produit' }).click();
  const search = page.getByRole('dialog', { name: 'Que cherchez-vous ?' });
  await expect(search).toBeVisible();
  await search.getByRole('textbox').fill('atelier');
  await search.getByRole('button', { name: 'Lancer la recherche' }).click();
  await expect(page.locator('.catalog-grid .product-card')).toHaveCount(4);
});

test('automated accessibility scan of homepage, product, catalogue and empty checkout', async ({
  page,
}) => {
  for (const route of ['/', '/boutique/', PRODUCT_URL, '/commande/']) {
    await page.goto(route);
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(scan.violations, `${route}: ${scan.violations.map((v) => v.id).join(', ')}`).toEqual([]);
  }
});
