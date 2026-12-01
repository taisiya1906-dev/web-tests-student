import { test, expect } from '../../fixtures/auth.fixture.js';

import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';

import { loadCredentials } from '../../configs/environment.js';


test('пустая форма показывает ошибки email и пароля', async ({ page }) => {

    // Arrange
    const mainPage = new MainPage(page);
    const loginPopup = new LoginPopupPage(page);

    await mainPage.open();

    // Act
    await mainPage.openLogin();
    await loginPopup.submit();

    // Assert
    await expect(loginPopup.emailError)
        .toHaveText('Email обязателен');

    await expect(loginPopup.passwordError)
        .toHaveText('Пароль обязателен');

});


test('вход через API и проверка email в профиле', async ({ authedPage }) => {

    // Arrange
    const mainPage = new MainPage(authedPage);
    const profilePage = new ProfilePage(authedPage);

    const { email } = loadCredentials();

    // Act
    await mainPage.openProfile();

    // Assert
    await expect(authedPage)
        .toHaveURL(/\/my\/profile/);

    await expect(profilePage.email(email))
        .toBeVisible();

});