import { test as base, expect } from './auth.fixture.js';
import { login } from '../helpers/auth.js';
import { loadCredentials } from '../configs/environment.js';
import { createTestAdvertisement, deleteOwnedAdvertisement } from '../helpers/advertisements.js';

export const test = base.extend({
    ads: async ({ request }, use) => {
        const auth = await login(request, loadCredentials());
        const createdIds = [];

        const ads = {
            async create() {
                const advertisement = await createTestAdvertisement(request, auth.token);
                createdIds.push(advertisement.id);
                return advertisement;
            },
            track(id) {
                if (!id) {
                    throw new Error('Для очистки объявления необходимо сохранить ID');
                }
                createdIds.push(id);
            }
        };

        try {
            await use(ads);
        } finally {
            const errors = [];
            for (const id of [...new Set(createdIds)].reverse()) {
                try {
                    await deleteOwnedAdvertisement(request, auth.token, auth.user.id, id);
                } catch (error) {
                    errors.push(`Не удалось удалить объявление ${id}: ${error.message}`);
                }
            }
            if (errors.length > 0) {
                throw new Error(errors.join('\n'));
            }
        }
    }
});

export { expect };
