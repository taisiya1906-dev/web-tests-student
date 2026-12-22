export class BasePage {
    constructor(page) {
        this.page = page;
    }

    async open(path = '/') {
        await this.page.goto(path);
    }

    advertisementLink(title) {
        return this.page.getByRole('link', { name: new RegExp(title) });
    }

    favoriteButton(title, selected) {
        return this.advertisementLink(title).locator('..').getByRole('button', {
            name: selected ? 'Убрать из избранного' : 'Добавить в избранное'
        });
    }
}
