import { test, expect } from '../../fixtures/auth.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';

test('Пустая форма показывает ошибки обязательных полей', async ({ authedPage }) => {
    const createPage = new CreateAdvertisementPage(authedPage);

    await test.step('Открываем форму создания объявления', async () => {
        await createPage.openCreateForm();
        await expect(authedPage).toHaveURL(/\/advertisements\/create/);
    });

    await test.step('Пытаемся опубликовать пустую форму', async () => {
        await createPage.publish();
    });

    await test.step('Проверяем ошибки трёх обязательных полей', async () => {
        await expect(createPage.validationMessage('Введите название объявления')).toBeVisible();
        await expect(createPage.validationMessage('Добавьте описание')).toBeVisible();
        await expect(createPage.validationMessage('Загрузите хотя бы одну фотографию')).toBeVisible();
        await expect(authedPage).toHaveURL(/\/advertisements\/create/);
    });
});
