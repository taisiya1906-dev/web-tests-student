
import { test, expect } from '@playwright/test';

test('Гость видит пустой список избранного', async ({ page }) => {
    await test.step('Открываем избранное без авторизации', async () => {
        await page.goto('/favorites');
    });

    await test.step('Проверяем пустое состояние', async () => {
        await expect(
            page.getByRole('heading', {
                name: 'Избранное',
                exact: true
            })
        ).toBeVisible();
        await expect(
    page.locator('[data-marker="favorite-button"]')
).toHaveCount(0);

        await expect(
            page.getByText('В избранном пока пусто', {
                exact: true
            })
        ).toBeVisible();
    });
});
