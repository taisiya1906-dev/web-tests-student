
import { test, expect } from '@playwright/test';

test('Гость перенаправляется на страницу входа при попытке создать объявление', async ({ page }) => {
    await test.step('Открываем страницу создания объявления без авторизации', async () => {
        await page.goto('/advertisements/create');
    });

    await test.step('Проверяем перенаправление на страницу входа', async () => {
        await expect(
            page,
            'Гость должен быть перенаправлен на /auth/login'
        ).toHaveURL(/\/auth\/login(?:[?#]|$)/);
    });

    await test.step('Проверяем заголовок страницы входа', async () => {
        await expect(
            page.getByRole('heading', { name: 'Вход в аккаунт' }),
            'На странице авторизации должен отображаться заголовок «Вход в аккаунт»'
        ).toBeVisible();
    });
});
