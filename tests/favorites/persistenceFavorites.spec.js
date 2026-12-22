import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('Избранное сохраняется после обновления страницы', async ({ page, ads }) => {
    const advertisement = await ads.create();
    const catalog = new CatalogPage(page);
    const favorites = new FavoritesPage(page);

    await test.step('Добавляем объявление из каталога', async () => {
        await catalog.findAdvertisement(advertisement.title);
        await expect(catalog.advertisementLink(advertisement.title)).toBeVisible();
        await catalog.addToFavorites(advertisement.title);
        await expect(catalog.favoriteButton(advertisement.title, true)).toBeVisible();
    });

    await test.step('Открываем избранное и обновляем страницу', async () => {
        await favorites.openFavorites();
        await expect(favorites.advertisementLink(advertisement.title)).toBeVisible();
        await page.reload();
    });

    await test.step('Карточка и выбранное сердечко сохранились', async () => {
        await expect(favorites.advertisementLink(advertisement.title)).toBeVisible();
        await expect(favorites.favoriteButton(advertisement.title, true)).toHaveAttribute('aria-pressed', 'true');
    });
});
