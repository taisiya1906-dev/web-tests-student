import { test, expect } from '@playwright/test';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';
import { LoginPage } from '../../pages/loginPage.js';

test('Гость перенаправляется на страницу входа при попытке создать объявление', async ({ page }) => {
    const createPage = new CreateAdvertisementPage(page);
    const loginPage = new LoginPage(page);

    await test.step('Открываем создание объявления гостем', async () => {
        await createPage.openCreateForm();
    });

    await test.step('Проверяем перенаправление и страницу входа', async () => {
        await expect(page).toHaveURL(/\/auth\/login(?:[?#]|$)/);
        await expect(loginPage.heading).toBeVisible();
    });
});
