import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { MyAdvertisementsPage } from '../../pages/myAdvertisementsPage.js';
import { AdvertisementDetailsPage } from '../../pages/advertisementDetailsPage.js';

test('Успешная публикация объявления', async ({ authedPage, ads }) => {
    test.setTimeout(90000);
    const createPage = new CreateAdvertisementPage(authedPage);
    const catalog = new CatalogPage(authedPage);
    const myAds = new MyAdvertisementsPage(authedPage);
    const details = new AdvertisementDetailsPage(authedPage);
    const title = `Тест публикации ${Date.now()}`;
    const description = 'Тестовое объявление для проверки публикации';
    const price = 1500;
    const quantity = 3;

    await test.step('Заполняем форму объявления', async () => {
        await createPage.openCreateForm();
        await createPage.fillTitle(title);
        await createPage.fillDescription(description);
        await createPage.fillPrice(price);
        await createPage.uploadPhoto();
        await createPage.enableMultipleQuantity();
        await createPage.fillQuantity(quantity);
    });

    await test.step('Публикуем объявление и сохраняем ID', async () => {
        const responsePromise = authedPage.waitForResponse(response => {
            const url = new URL(response.url());
            return response.request().method() === 'POST' && url.pathname === '/api/v1/advertisement';
        });
        await createPage.publish();
        const response = await responsePromise;
        const result = await response.json();
        if (result.id) {
            ads.track(result.id);
        }
        expect(response.status(), 'Публикация должна вернуть HTTP 201').toBe(201);
        expect(result.id, 'Ответ публикации должен содержать ID').toBeTruthy();
    });

    await test.step('Проверяем своё объявление в профиле', async () => {
        await myAds.openMyAdvertisements();
        await expect(myAds.advertisementLink(title)).toBeVisible();
    });

    await test.step('Ищем и открываем объявление в каталоге', async () => {
        await catalog.findAdvertisement(title);
        await expect(catalog.advertisementLink(title)).toBeVisible();
        await catalog.openAdvertisement(title);
    });

    await test.step('Проверяем название, описание, цену, количество и фото', async () => {
        await expect(details.heading(title)).toBeVisible();
        await expect(details.description(description)).toBeVisible();
        await expect(details.price(price)).toBeVisible();
        await expect(details.quantity(quantity)).toBeVisible();
        const photo = details.photo(title);
        await expect(photo).toBeVisible();
        await expect(photo).toHaveJSProperty('complete', true);
        await expect.poll(() => photo.evaluate(image => image.naturalWidth), {
            message: 'Загруженное фото должно иметь ненулевую ширину'
        }).toBeGreaterThan(0);
    });
});
