import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('Гость удаляет объявление из избранного', async ({ page, ads }) => {
    const advertisement = await ads.create();
    const catalog = new CatalogPage(page);
    const favorites = new FavoritesPage(page);

    await test.step('Добавляем объявление из каталога', async () => {
        await catalog.findAdvertisement(advertisement.title);
        await expect(catalog.advertisementLink(advertisement.title)).toBeVisible();
        await catalog.addToFavorites(advertisement.title);
        await expect(catalog.favoriteButton(advertisement.title, true)).toBeVisible();
    });

    await test.step('Удаляем объявление из избранного', async () => {
        await favorites.openFavorites();
        await expect(favorites.advertisementLink(advertisement.title)).toBeVisible();
        await favorites.removeFromFavorites(advertisement.title);
        await expect(favorites.advertisementLink(advertisement.title)).toHaveCount(0);
        await expect(favorites.emptyMessage).toBeVisible();
        await expect(favorites.cardFavoriteButtons).toHaveCount(0);
    });

    await test.step('В каталоге сердечко снова не выбрано', async () => {
        await catalog.findAdvertisement(advertisement.title);
        await expect(catalog.advertisementLink(advertisement.title)).toBeVisible();
        await expect(catalog.favoriteButton(advertisement.title, false)).toHaveAttribute('aria-pressed', 'false');
    });
});
