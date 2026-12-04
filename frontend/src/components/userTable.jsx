import Table from 'react-bootstrap/Table';
import { authClient } from '../../auth';
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:3000';

async function getNeonToken() {
    const { data, error } = await authClient.getSession();
    if (error) throw error;

    const token = data?.session?.token;
    if (!token) throw new Error('No hay una sesión autenticada de Neon');

    return token;
}

function table() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();

        const loadUsers = async () => {
            try {
                const token = await getNeonToken();
                const response = await fetch(`${API_URL}/user`, {
                    headers: { Authorization: `Bearer ${token}` },
                    signal: controller.signal,
                });
                const result = await response.json();

                if (!response.ok || !Array.isArray(result.message)) {
                    throw new Error(result.message || 'No se pudieron cargar los usuarios');
                }

                setUsers(result.message);
            } catch (loadError) {
                if (loadError.name !== 'AbortError') {
                    setError(loadError.message || 'No se pudieron cargar los usuarios');
                }
            }
        };

        loadUsers();
        return () => controller.abort();
    }, []);

    return (
        <div className="page-shell table-page">
            {error && <div className="alert alert-danger">{error}</div>}
            {!error &&
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((user, index) => (
                            <tr key={user.id}>
                                <td>{index + 1}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.role}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            }
        </div>
    );
}

export default table;