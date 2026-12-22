import { BasePage } from './basePage.js';

export class CreateAdvertisementPage extends BasePage {
    constructor(page) {
        super(page);
        this.titleInput = page.getByRole('textbox', { name: 'Название объявления *' });
        this.descriptionInput = page.getByRole('textbox', { name: 'Описание *' });
        this.priceInput = page.getByRole('textbox', { name: 'Цена' });
        this.photoInput = page.locator('input[type="file"]');
        this.photoPreview = page.getByRole('img', { name: 'New preview' });
        this.quantityToggle = page.locator('[data-marker="quantity-toggle"]');
        this.quantityInput = page.getByRole('spinbutton', { name: 'Количество' });
        this.publishButton = page.getByRole('button', { name: 'Опубликовать' });
    }

    async openCreateForm() {
        await this.open('/advertisements/create');
    }

    async fillTitle(title) {
        await this.titleInput.fill(title);
    }

    async fillDescription(description) {
        await this.descriptionInput.fill(description);
    }

    async fillPrice(price) {
        await this.priceInput.fill(String(price));
    }

    async uploadPhoto(photoPath = 'assets/test-photo.png') {
        await this.photoInput.setInputFiles(photoPath);
    }

    async enableMultipleQuantity() {
        await this.quantityToggle.click();
    }

    async fillQuantity(quantity) {
        await this.quantityInput.fill(String(quantity));
    }

    async publish() {
        await this.publishButton.click();
    }

    validationMessage(message) {
        return this.page.getByText(message, { exact: true });
    }

    async photoFilename() {
        return this.photoInput.evaluate(input => input.files?.[0]?.name ?? null);
    }
}
