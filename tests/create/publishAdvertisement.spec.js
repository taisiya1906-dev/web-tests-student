
import { test, expect } from '../../fixtures/auth.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';
import { deleteOwnedAdvertisement } from '../../helpers/advertisements.js';
import { login } from '../../helpers/auth.js';
import { loadCredentials } from '../../configs/environment.js';

test('Успешная публикация объявления', async ({ authedPage, request }) => {
    const createPage = new CreateAdvertisementPage(authedPage);

    const title = `Тест публикации ${Date.now()}`;
    const description = 'Тестовое объявление для проверки публикации';
    const price = 1500;
    const quantity = 3;

    let advertisementId;

    // Получаем данные владельца для безопасной очистки.
    const auth = await login(request, loadCredentials());

    try {
        await test.step('Заполняем форму объявления', async () => {
            await createPage.openCreateForm();

            await createPage.fillTitle(title);
            await createPage.fillDescription(description);
            await createPage.fillPrice(price);
            await createPage.uploadPhoto();

            await createPage.enableMultipleQuantity();
            await createPage.fillQuantity(quantity);
        });

        await test.step('Публикуем объявление', async () => {
            const [response] = await Promise.all([
                authedPage.waitForResponse(response => {
                    const url = new URL(response.url());

                    return (
                        response.request().method() === 'POST' &&
                        url.pathname === '/api/v1/advertisement'
                    );
                }),
                createPage.publish()
            ]);

            expect(
                response.status(),
                'Сервер должен вернуть HTTP 201'
            ).toBe(201);

            const advertisement = await response.json();

            advertisementId = advertisement.id;

            expect(
                advertisementId,
                'Ответ API должен содержать ID нового объявления'
            ).toBeTruthy();

            console.log('Создано объявление:', advertisementId);
        });

        await test.step('Проверяем объявление в разделе Мои объявления', async () => {
    await authedPage.goto('/my/advertisements');

    const advertisementLink = authedPage.getByRole('link', {
        name: new RegExp(title)
    });

    await expect(
        advertisementLink,
        'Опубликованное объявление должно отображаться в профиле'
    ).toBeVisible();
});

await test.step('Ищем опубликованное объявление в каталоге', async () => {
    await authedPage.goto('/');

    const searchInput = authedPage.getByRole('textbox', {
        name: 'Что ищем?'
    });

    await expect(searchInput).toBeVisible();

    await searchInput.fill(title);
    await searchInput.press('Enter');

    const advertisementLink = authedPage.getByRole('link', {
        name: new RegExp(title)
    });

    await expect(
        advertisementLink,
        'В результатах поиска должно отображаться наше объявление'
    ).toBeVisible();
    
await advertisementLink.click();

await test.step('Проверяем данные карточки объявления', async () => {
    await expect(
        authedPage.getByRole('heading', {
            name: title,
            exact: true
        }),
        'Название объявления должно совпадать с введённым'
    ).toBeVisible();

    await expect(
        authedPage.getByText(description, { exact: true }),
        'Описание объявления должно совпадать с введённым'
    ).toBeVisible();
    
await expect(
    authedPage.getByText(`В наличии ${quantity} шт.`, {
        exact: true
    }),
    'Количество товара должно совпадать с введённым'
).toBeVisible();

await expect(
    authedPage.getByText(
        `${price.toLocaleString('ru-RU')} ₽`,
        { exact: true }
    ),
    'Цена объявления должна совпадать с введённой'
).toBeVisible();


    const photo = authedPage.getByRole('img', {
        name: new RegExp(title)
    });

    await expect(
        photo,
        'Фотография объявления должна отображаться'
    ).toBeVisible();

    await expect(photo).toHaveJSProperty('complete', true);

    await expect.poll(
        () => photo.evaluate(image => image.naturalWidth),
        { message: 'Фотография должна успешно загрузиться' }
    ).toBeGreaterThan(0);
});

});


    } finally {
        if (advertisementId) {
            await deleteOwnedAdvertisement(
                request,
                auth.token,
                auth.user.id,
                advertisementId
            );

            console.log('Удалено объявление:', advertisementId);
        }
    }
});
