export async function login(request, credentials) {

    const res = await request.post('/api/v1/auth/login', {
        data: credentials
    });

    if (!res.ok()) {
        throw new Error(
            'Ошибка входа: ' + res.status()
        );
    }

    return res.json();
}


export async function applyAuthToLocalStorage(page, auth) {

    const { user, token } = auth;

    if (!user || !token) {
        throw new Error('В ответе API нет user или token');
    }

    await page.goto('/');

    await page.evaluate(({ user, token }) => {

        localStorage.setItem('auth_token', token);

        localStorage.setItem(
            'auth_user',
            JSON.stringify(user)
        );

        localStorage.setItem(
            'auth-storage',
            JSON.stringify({
                state: {
                    user: user,
                    token: token
                },
                version: 0
            })
        );

    }, { user, token });

    await page.reload();
}
