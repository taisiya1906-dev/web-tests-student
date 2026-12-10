
import { test, expect } from '../../fixtures/auth.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';

test('Количество больше 100 не позволяет создать объявление', async ({ authedPage }) => {
    const createPage = new CreateAdvertisementPage(authedPage);

    const title = `Тест количества ${Date.now()}`;
    const description = 'Проверка ограничения максимального количества';
    const invalidQuantity = '101';

    await test.step('Открываем форму и заполняем обязательные поля', async () => {
        await createPage.openCreateForm();

        await createPage.fillTitle(title);
        await createPage.fillDescription(description);
        await createPage.fillPrice(1000);
        await createPage.uploadPhoto();

        await createPage.enableMultipleQuantity();
        

        await expect(createPage.quantityInput).toBeVisible();
        await createPage.fillQuantity(invalidQuantity);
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

    await test.step('Проверяем ошибку количества и сохранение данных', async () => {
        await expect(
            authedPage.getByText('Количество не должно превышать 100', {
                exact: true
            })
        ).toBeVisible();

        await expect(authedPage).toHaveURL(/\/advertisements\/create/);

        await expect(createPage.titleInput).toHaveValue(title);
        await expect(createPage.descriptionInput).toHaveValue(description);
        await expect(createPage.quantityInput).toHaveValue(invalidQuantity);
    });

    await test.step('Проверяем отсутствие запроса создания', async () => {
        expect(
            creationRequests,
            'При количестве 101 запрос создания объявления не должен отправляться'
        ).toHaveLength(0);
    });
});
