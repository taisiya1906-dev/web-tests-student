import { BasePage } from './basePage.js';

export class MainPage extends BasePage {

    constructor(page) {
        super(page);

        this.loginButton = page.locator(
            '[data-marker="login-button-desktop"]'
        );

        this.userMenu = page.getByRole('button', {
            name: 'Таисия Таисия'
        });

        this.profileLink = page.getByRole('link', {
            name: 'Профиль и настройки'
        });
    }

    async openLogin() {
        await this.loginButton.click();
    }

    async openProfile() {
        await this.userMenu.click();
        await this.profileLink.click();
    }
}