import { BasePage } from './basePage.js';

export class MyAdvertisementsPage extends BasePage {
    async openMyAdvertisements() {
        await this.open('/my/advertisements');
    }
}
