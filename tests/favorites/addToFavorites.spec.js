import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('Гость добавляет объявление в избранное', async ({ page, ads }) => {
    const advertisement = await ads.create();
    const catalog = new CatalogPage(page);
    const favorites = new FavoritesPage(page);

    await test.step('Находим объявление в каталоге', async () => {
        await catalog.findAdvertisement(advertisement.title);
        await expect(catalog.advertisementLink(advertisement.title)).toBeVisible();
    });

    await test.step('Добавляем объявление в избранное', async () => {
        await catalog.addToFavorites(advertisement.title);
        await expect(catalog.favoriteButton(advertisement.title, true)).toHaveAttribute('aria-pressed', 'true');
    });

    await test.step('Проверяем название и ID в избранном', async () => {
        await favorites.openFavorites();
        await expect(favorites.heading).toBeVisible();
        const favorite = favorites.advertisementLink(advertisement.title);
        await expect(favorite).toBeVisible();
        await expect(favorite).toHaveAttribute('href', new RegExp(advertisement.id));
    });
});
