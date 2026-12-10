
import { test, expect } from '../../fixtures/auth.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';

test('Пустая форма показывает ошибки обязательных полей', async ({ authedPage }) => {
    const createPage = new CreateAdvertisementPage(authedPage);

    await test.step('Открываем форму создания объявления', async () => {
        await createPage.openCreateForm();

        await expect(
            authedPage,
            'Должна открыться форма создания объявления'
        ).toHaveURL(/\/advertisements\/create/);
    });

    await test.step('Пытаемся опубликовать пустую форму', async () => {
        await createPage.publish();
    });

    await test.step('Проверяем ошибки обязательных полей', async () => {
        await expect(
            authedPage.getByText('Введите название объявления', { exact: true }),
            'Не отображается ошибка обязательного названия'
        ).toBeVisible();

        await expect(
            authedPage.getByText('Добавьте описание', { exact: true }),
            'Не отображается ошибка обязательного описания'
        ).toBeVisible();

        await expect(
            authedPage.getByText('Загрузите хотя бы одну фотографию', { exact: true }),
            'Не отображается ошибка обязательной фотографии'
        ).toBeVisible();

        await expect(
            authedPage,
            'После отправки пустой формы пользователь должен остаться на странице создания'
        ).toHaveURL(/\/advertisements\/create/);
    });
});
