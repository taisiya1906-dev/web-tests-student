import { BasePage } from './basePage.js';

export class AdvertisementDetailsPage extends BasePage {
    heading(title) {
        return this.page.getByRole('heading', { name: title, exact: true });
    }

    description(text) {
        return this.page.getByText(text, { exact: true });
    }

    price(value) {
        return this.page.getByText(`${value.toLocaleString('ru-RU')} ₽`, { exact: true });
    }

    quantity(value) {
        return this.page.getByText(`В наличии ${value} шт.`, { exact: true });
    }

    photo(title) {
        return this.page.getByRole('img', { name: new RegExp(title) });
    }
}
