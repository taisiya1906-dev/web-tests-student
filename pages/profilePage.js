import { BasePage } from './basePage.js';

export class ProfilePage extends BasePage {

    constructor(page) {
        super(page);
    }

    email(expectedEmail) {
        return this.page.getByText(expectedEmail, {
            exact: true
        });
    }
}