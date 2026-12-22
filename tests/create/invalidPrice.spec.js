import { test, expect } from '../../fixtures/auth.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';

test('Цена выше 1 000 000 рублей не позволяет создать объявление', async ({ authedPage }) => {
    const createPage = new CreateAdvertisementPage(authedPage);
    const title = `Тест цены ${Date.now()}`;
    const description = 'Проверка ограничения максимальной цены';
    const invalidPrice = '1000001';
    const quantity = '3';
    const creationRequests = [];

    await test.step('Заполняем форму, количество и фото', async () => {
        await createPage.openCreateForm();
        await createPage.fillTitle(title);
        await createPage.fillDescription(description);
        await createPage.fillPrice(invalidPrice);
        await createPage.uploadPhoto();
        await createPage.enableMultipleQuantity();
        await createPage.fillQuantity(quantity);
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
            createPage.validationMessage('Цена не должна превышать 1 000 000 ₽')
        ).toBeVisible();
        await expect(authedPage).toHaveURL(/\/advertisements\/create/);
        await expect(createPage.titleInput).toHaveValue(title);
        await expect(createPage.descriptionInput).toHaveValue(description);
        await expect(createPage.priceInput).toHaveValue(invalidPrice);
        await expect(createPage.quantityInput).toHaveValue(quantity);
        await expect(
    createPage.photoPreview,
    'После ошибки цены миниатюра загруженной фотографии должна остаться в форме'
).toBeVisible();
    });

    await test.step('Проверяем отсутствие запроса публикации', async () => {
        expect(creationRequests, 'Запрос POST /api/v1/advertisement не должен отправляться').toHaveLength(0);
    });
});
