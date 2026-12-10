
import { test, expect } from '@playwright/test';

import { login } from '../../helpers/auth.js';
import { loadCredentials } from '../../configs/environment.js';

import {
    createTestAdvertisement,
    deleteOwnedAdvertisement
} from '../../helpers/advertisements.js';

import { FavoritesPage } from '../../pages/favoritesPage.js';

test('Гость добавляет объявление в избранное', async ({ page, request }) => {
    const auth = await login(request, loadCredentials());

    let advertisement;

    try {
        advertisement = await createTestAdvertisement(
            request,
            auth.token
        );

        const favoritesPage = new FavoritesPage(page);

        await test.step('Открываем каталог и находим объявление', async () => {
            await page.goto('/');

            const searchInput = page.getByRole('textbox', {
                name: 'Что ищем?'
            });

            await searchInput.fill(advertisement.title);
            await searchInput.press('Enter');

            await expect(
                favoritesPage.advertisementLink(advertisement.title)
            ).toBeVisible();
        });

        await test.step('Добавляем объявление в избранное', async () => {
            const addButton = favoritesPage.addButton().first();

            await expect(addButton).toBeVisible();
            await addButton.click();

            await expect(
                favoritesPage.removeButton().first()
            ).toBeVisible();
        });

        await test.step('Проверяем объявление в избранном', async () => {
            await favoritesPage.openFavorites();

            await expect(favoritesPage.heading).toBeVisible();

            const favoriteLink = favoritesPage.advertisementLink(
                advertisement.title
            );

            await expect(favoriteLink).toBeVisible();

            await expect(favoriteLink).toHaveAttribute(
                'href',
                new RegExp(advertisement.id)
            );
        });

    } finally {
        if (advertisement) {
            await deleteOwnedAdvertisement(
                request,
                auth.token,
                auth.user.id,
                advertisement.id
            );

            console.log('Удалено объявление:', advertisement.id);
        }
    }
});
