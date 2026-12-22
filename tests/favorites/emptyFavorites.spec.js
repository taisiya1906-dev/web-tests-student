import { test, expect } from '@playwright/test';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('Гость видит пустой список избранного', async ({ page }) => {
    const favorites = new FavoritesPage(page);

    await test.step('Открываем избранное без авторизации', async () => {
        await favorites.openFavorites();
    });

    await test.step('Проверяем пустое состояние', async () => {
        await expect(favorites.heading).toBeVisible();
        await expect(favorites.emptyMessage).toBeVisible();
        await expect(favorites.cardFavoriteButtons).toHaveCount(0);
    });
});
