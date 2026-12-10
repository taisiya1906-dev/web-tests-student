
import { test, expect } from '@playwright/test';

import { login } from '../../helpers/auth.js';
import { loadCredentials } from '../../configs/environment.js';

import {
    createTestAdvertisement,
    deleteOwnedAdvertisement
} from '../../helpers/advertisements.js';

import { FavoritesPage } from '../../pages/favoritesPage.js';

test('Гость удаляет объявление из избранного', async ({ page, request }) => {
    const auth = await login(request, loadCredentials());

    let advertisement;

    try {
        advertisement = await createTestAdvertisement(
            request,
            auth.token
        );

        const favoritesPage = new FavoritesPage(page);

        await page.goto('/');

        const searchInput = page.getByRole('textbox', {
            name: 'Что ищем?'
        });

        await searchInput.fill(advertisement.title);
        await searchInput.press('Enter');

        await expect(
            favoritesPage.advertisementLink(advertisement.title)
        ).toBeVisible();

        await favoritesPage.addButton().first().click();

        await expect(
            favoritesPage.removeButton().first()
        ).toBeVisible();

        await favoritesPage.openFavorites();

        const favoriteLink = favoritesPage.advertisementLink(
            advertisement.title
        );

        await expect(favoriteLink).toBeVisible();

        await favoriteLink.locator('..').getByRole('button', {
            name: 'Убрать из избранного'
        }).click();

        await expect(favoriteLink).toHaveCount(0);

        await expect(
            favoritesPage.emptyMessage
        ).toBeVisible();

        await page.goto('/');

        await searchInput.fill(advertisement.title);
        await searchInput.press('Enter');

        await expect(
            favoritesPage.advertisementLink(advertisement.title)
        ).toBeVisible();

        
const catalogLink = favoritesPage.advertisementLink(
    advertisement.title
);

await expect(catalogLink).toBeVisible();

await expect(
    catalogLink.locator('..').getByRole('button', {
        name: 'Добавить в избранное'
    })
).toBeVisible();


    } finally {
        if (advertisement) {
            await deleteOwnedAdvertisement(
                request,
                auth.token,
                auth.user.id,
                advertisement.id
            );
        }
    }
});
