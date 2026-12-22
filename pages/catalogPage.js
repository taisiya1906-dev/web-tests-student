import { BasePage } from './basePage.js';

export class CatalogPage extends BasePage {
    constructor(page) {
        super(page);
        this.searchInput = page.getByRole('textbox', { name: 'Что ищем?' });
    }

    async findAdvertisement(title) {
        await this.open('/');
        await this.searchInput.fill(title);
        await this.searchInput.press('Enter');
    }

    async openAdvertisement(title) {
        await this.advertisementLink(title).click();
    }

    async addToFavorites(title) {
        await this.favoriteButton(title, false).click();
    }
}
