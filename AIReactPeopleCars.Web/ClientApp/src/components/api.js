export async function api(path, options = {}) {
    const response = await fetch('/api' + path, {
        ...options,
        headers: { 'Content-Type': 'application/json', ...options.headers },
    });
    if (!response.ok) {
        let message = response.status === 404 ? 'Person not found.' : 'The request could not be completed. Please try again.';
        try {
            const body = await response.json();
            if (body.errors) message = Object.values(body.errors).flat().join(' ');
        } catch { /* Response may have no JSON body. */ }
        throw new Error(message);
    }
    return response.status === 204 ? null : response.json();
}

export function post(path, data) {
    return api(path, { method: 'POST', body: JSON.stringify(data) });
}
