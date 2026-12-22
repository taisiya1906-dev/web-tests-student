import { BasePage } from './basePage.js';

export class FavoritesPage extends BasePage {
    constructor(page) {
        super(page);
        this.heading = page.getByRole('heading', { name: 'Избранное', exact: true });
        this.emptyMessage = page.getByText('В избранном пока пусто', { exact: true });
        this.searchInput = page.getByRole('searchbox', { name: 'Поиск по названию…' });
        this.cardFavoriteButtons = page.locator('[data-marker="favorite-button"]');
    }

    async openFavorites() {
        await this.open('/favorites');
    }

    async search(query) {
        await this.searchInput.fill(query);
    }

    async clearSearch() {
        await this.searchInput.fill('');
    }

    async removeFromFavorites(title) {
        await this.favoriteButton(title, true).click();
    }

    addButton() {
        return this.page.getByRole('button', { name: 'Добавить в избранное' });
    }

    removeButton() {
        return this.page.getByRole('button', { name: 'Убрать из избранного' });
    }
}
