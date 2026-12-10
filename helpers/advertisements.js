import { readFileSync } from 'node:fs';
export async function deleteOwnedAdvertisement(
    request,
    token,
    userId,
    advertisementId
) {
    if (!token || !userId || !advertisementId) {
        throw new Error('Для удаления не хватает данных объявления или владельца');
    }

    const headers = {
        Authorization: `Bearer ${token}`
    };

    const getResponse = await request.get('/api/v1/advertisement', {
        headers,
        params: { id: advertisementId }
    });

    if (!getResponse.ok()) {
        throw new Error(
            `Не удалось проверить объявление: HTTP ${getResponse.status()}`
        );
    }

    const advertisement = await getResponse.json();

    if (String(advertisement.user_id) !== String(userId)) {
        throw new Error(
            'Удаление отменено: объявление принадлежит другому пользователю'
        );
    }

    const deleteResponse = await request.delete('/api/v1/advertisement', {
        headers,
        params: { id: advertisementId }
    });

    if (deleteResponse.status() !== 204) {
        throw new Error(
            `Не удалось удалить объявление: HTTP ${deleteResponse.status()}`
        );
    }
}


export async function createTestAdvertisement(request, token) {
    const title = `Тест избранного ${crypto.randomUUID().slice(0, 8)}`;
    const description = 'Автоматический тест избранного';
    const price = 1500;
    const quantity = 3;

    const response = await request.post('/api/v1/advertisement', {
        headers: {
            Authorization: `Bearer ${token}`
        },
        multipart: {
            title,
            description,
            price: String(price),
            quantity: String(quantity),
            photos: {
                name: 'test-photo.png',
                mimeType: 'image/png',
                buffer: readFileSync('assets/test-photo.png')
            }
        }
    });

    
if (response.status() !== 201) {
    const responseBody = await response.text();

    throw new Error(
        `Не удалось создать тестовое объявление: HTTP ${response.status()}\n` +
        `Ответ сервера: ${responseBody}`
    );
}


    const advertisement = await response.json();

    if (!advertisement.id) {
        throw new Error('В ответе API отсутствует ID объявления');
    }

    return {
        id: advertisement.id,
        title,
        description,
        price,
        quantity
    };
}
