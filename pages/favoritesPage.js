
import { BasePage } from './basePage.js';

export class FavoritesPage extends BasePage {
    constructor(page) {
        super(page);

        this.heading = page.getByRole('heading', {
            name: 'Избранное',
            exact: true
        });

        this.emptyMessage = page.getByText(
            'В избранном пока пусто',
            { exact: true }
        );
    }

    async openFavorites() {
        await this.open('/favorites');
    }

    advertisementLink(title) {
        return this.page.getByRole('link', {
            name: new RegExp(title)
        });
    }

    addButton() {
        return this.page.getByRole('button', {
            name: 'Добавить в избранное'
        });
    }

    removeButton() {
        return this.page.getByRole('button', {
            name: 'Убрать из избранного'
        });
    }
}
