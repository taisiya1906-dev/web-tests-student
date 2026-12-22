import { test, expect } from '../../fixtures/auth.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';

test('Количество больше 100 не позволяет создать объявление', async ({ authedPage }) => {
    const createPage = new CreateAdvertisementPage(authedPage);
    const title = `Тест количества ${Date.now()}`;
    const description = 'Проверка ограничения максимального количества';
    const price = '1000';
    const invalidQuantity = '101';
    const creationRequests = [];

    await test.step('Заполняем форму, цену и фото', async () => {
        await createPage.openCreateForm();
        await createPage.fillTitle(title);
        await createPage.fillDescription(description);
        await createPage.fillPrice(price);
        await createPage.uploadPhoto();
        await createPage.enableMultipleQuantity();
        await createPage.fillQuantity(invalidQuantity);
    });

    authedPage.on('request', request => {
        const url = new URL(request.url());
        if (request.method() === 'POST' && url.pathname === '/api/v1/advertisement') {
            creationRequests.push(request.url());
        }
    });

    await test.step('Публикуем и проверяем сохранение каждого поля и фотографии', async () => {
        await createPage.publish();
        await expect(
            createPage.validationMessage('Количество не должно превышать 100')
        ).toBeVisible();
        await expect(authedPage).toHaveURL(/\/advertisements\/create/);
        await expect(createPage.titleInput).toHaveValue(title);
        await expect(createPage.descriptionInput).toHaveValue(description);
        await expect(createPage.priceInput).toHaveValue(price);
        await expect(createPage.quantityInput).toHaveValue(invalidQuantity);
        await expect(
    createPage.photoPreview,
    'После ошибки количества миниатюра загруженной фотографии должна остаться в форме'
).toBeVisible();
    });

    await test.step('Проверяем отсутствие запроса публикации', async () => {
        expect(creationRequests, 'Запрос POST /api/v1/advertisement не должен отправляться').toHaveLength(0);
    });
});
