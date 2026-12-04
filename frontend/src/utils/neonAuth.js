import { authClient } from '../../auth';

export async function getAuthHeaders() {
    const { data, error } = await authClient.getSession();
    if (error) throw error;

    const token = data?.session?.token;
    if (!token) throw new Error('Debes iniciar sesión para realizar esta acción');

    return { Authorization: `Bearer ${token}` };
}
