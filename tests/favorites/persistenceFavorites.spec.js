
import { test, expect } from '@playwright/test';

import { login } from '../../helpers/auth.js';
import { loadCredentials } from '../../configs/environment.js';

import {
    createTestAdvertisement,
    deleteOwnedAdvertisement
} from '../../helpers/advertisements.js';

import { FavoritesPage } from '../../pages/favoritesPage.js';

test('Избранное сохраняется после обновления страницы', async ({ page, request }) => {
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

        await page.reload();

        await expect(
            favoritesPage.advertisementLink(advertisement.title)
        ).toBeVisible();

        await expect(
            favoritesPage.removeButton()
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
