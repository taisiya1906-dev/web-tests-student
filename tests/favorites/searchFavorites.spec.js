
import { test, expect } from '@playwright/test';

import { login } from '../../helpers/auth.js';
import { loadCredentials } from '../../configs/environment.js';

import {
    createTestAdvertisement,
    deleteOwnedAdvertisement
} from '../../helpers/advertisements.js';

import { FavoritesPage } from '../../pages/favoritesPage.js';

test('Поиск в избранном скрывает и возвращает объявления', async ({ page, request }) => {
    test.setTimeout(90000);

    const auth = await login(request, loadCredentials());
    const advertisements = [];
    const favoritesPage = new FavoritesPage(page);

    try {
        await test.step('Создаём два тестовых объявления', async () => {
            const first = await createTestAdvertisement(request, auth.token);
            advertisements.push(first);

            const second = await createTestAdvertisement(request, auth.token);
            advertisements.push(second);

            expect(first.id).not.toBe(second.id);
        });

        await test.step('Добавляем оба объявления в избранное', async () => {
            for (const advertisement of advertisements) {
                await page.goto('/');

                const catalogSearch = page.getByRole('textbox', {
                    name: 'Что ищем?'
                });

                await catalogSearch.fill(advertisement.title);
                await catalogSearch.press('Enter');

                const advertisementLink = favoritesPage.advertisementLink(
                    advertisement.title
                );

                await expect(advertisementLink).toBeVisible();

                const addButton = advertisementLink.locator('..').getByRole(
                    'button',
                    { name: 'Добавить в избранное' }
                );

                await expect(addButton).toBeVisible();
                await addButton.click();

                await expect(
                    advertisementLink.locator('..').getByRole('button', {
                        name: 'Убрать из избранного'
                    })
                ).toBeVisible();
            }
        });

        await test.step('Проверяем оба объявления в избранном', async () => {
            await favoritesPage.openFavorites();

            for (const advertisement of advertisements) {
                const favoriteLink = favoritesPage.advertisementLink(
                    advertisement.title
                );

                await expect(favoriteLink).toBeVisible();

                await expect(favoriteLink).toHaveAttribute(
                    'href',
                    new RegExp(advertisement.id)
                );

                await expect(
                    favoriteLink.locator('..').getByRole('button', {
                        name: 'Убрать из избранного'
                    })
                ).toHaveAttribute('aria-pressed', 'true');
            }
        });

        await test.step('Ищем несуществующее объявление', async () => {
            const favoritesSearch = page.getByRole('searchbox', {
                name: 'Поиск по названию…'
            });

            await favoritesSearch.fill(
                `Несуществующее объявление ${crypto.randomUUID()}`
            );

            for (const advertisement of advertisements) {
                await expect(
                    favoritesPage.advertisementLink(advertisement.title)
                ).toHaveCount(0);
            }
        });

        await test.step('Очищаем поиск и проверяем восстановление карточек', async () => {
            const favoritesSearch = page.getByRole('searchbox', {
                name: 'Поиск по названию…'
            });

            await favoritesSearch.fill('');

            for (const advertisement of advertisements) {
                const favoriteLink = favoritesPage.advertisementLink(
                    advertisement.title
                );

                await expect(favoriteLink).toBeVisible();

                await expect(favoriteLink).toHaveAttribute(
                    'href',
                    new RegExp(advertisement.id)
                );

                await expect(
                    favoriteLink.locator('..').getByRole('button', {
                        name: 'Убрать из избранного'
                    })
                ).toHaveAttribute('aria-pressed', 'true');
            }
        });

    } finally {
        for (const advertisement of advertisements) {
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
