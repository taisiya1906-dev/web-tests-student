
import { test, expect } from '../../fixtures/auth.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';

test('Цена выше 1 000 000 рублей не позволяет создать объявление', async ({ authedPage }) => {
    const createPage = new CreateAdvertisementPage(authedPage);

    const title = `Тест цены ${Date.now()}`;
    const description = 'Проверка ограничения максимальной цены';
    const invalidPrice = '1000001';

    await test.step('Открываем форму и заполняем обязательные поля', async () => {
        await createPage.openCreateForm();

        await createPage.fillTitle(title);
        await createPage.fillDescription(description);
        await createPage.fillPrice(invalidPrice);
        await createPage.uploadPhoto();
    });

    const creationRequests = [];

    authedPage.on('request', request => {
        const url = new URL(request.url());

        if (
            request.method() === 'POST' &&
            url.pathname === '/api/v1/advertisement'
        ) {
            creationRequests.push(request.url());
        }
    });

    await test.step('Пытаемся опубликовать объявление', async () => {
        await createPage.publish();
    });

    await test.step('Проверяем сообщение и сохранение введённых данных', async () => {
        await expect(
            authedPage.getByText('Цена не должна превышать 1 000 000 ₽', { exact: true })
        ).toBeVisible();

        await expect(authedPage).toHaveURL(/\/advertisements\/create/);

        await expect(createPage.titleInput).toHaveValue(title);
        await expect(createPage.descriptionInput).toHaveValue(description);
        await expect(createPage.priceInput).toHaveValue(invalidPrice);
    });

    await test.step('Проверяем, что запрос создания не отправлялся', async () => {
        expect(
            creationRequests,
            'При некорректной цене POST /api/v1/advertisement не должен отправляться'
        ).toHaveLength(0);
    });
});
