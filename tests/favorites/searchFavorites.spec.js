import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('Поиск в избранном скрывает и возвращает объявления', async ({ page, ads }) => {
    test.setTimeout(90000);
    const advertisements = [await ads.create(), await ads.create()];
    const catalog = new CatalogPage(page);
    const favorites = new FavoritesPage(page);

    await test.step('Добавляем оба объявления в избранное', async () => {
        expect(advertisements[0].id).not.toBe(advertisements[1].id);
        for (const advertisement of advertisements) {
            await catalog.findAdvertisement(advertisement.title);
            await expect(catalog.advertisementLink(advertisement.title)).toBeVisible();
            await catalog.addToFavorites(advertisement.title);
            await expect(catalog.favoriteButton(advertisement.title, true)).toHaveAttribute('aria-pressed', 'true');
        }
    });

    await test.step('Проверяем обе карточки в избранном', async () => {
        await favorites.openFavorites();
        for (const advertisement of advertisements) {
            const favorite = favorites.advertisementLink(advertisement.title);
            await expect(favorite).toBeVisible();
            await expect(favorite).toHaveAttribute('href', new RegExp(advertisement.id));
            await expect(favorites.favoriteButton(advertisement.title, true)).toHaveAttribute('aria-pressed', 'true');
        }
    });

    await test.step('Поиск без совпадений показывает пустое избранное', async () => {
        await favorites.search(`Несуществующее объявление ${crypto.randomUUID()}`);
        await expect(favorites.emptyMessage).toBeVisible();
        await expect(favorites.cardFavoriteButtons).toHaveCount(0);
        for (const advertisement of advertisements) {
            await expect(favorites.advertisementLink(advertisement.title)).toHaveCount(0);
        }
    });

    await test.step('После очистки поиска обе карточки возвращаются', async () => {
        await favorites.clearSearch();
        for (const advertisement of advertisements) {
            const favorite = favorites.advertisementLink(advertisement.title);
            await expect(favorite).toBeVisible();
            await expect(favorite).toHaveAttribute('href', new RegExp(advertisement.id));
            await expect(favorites.favoriteButton(advertisement.title, true)).toHaveAttribute('aria-pressed', 'true');
        }
    });
});
