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
    const [history, setHistory] = useState([]);
    const [error, setError] = useState('')
    useEffect(() => {
        const controller = new AbortController();

        const loadHistory = async () => {
            try {
                const token = await getNeonToken();
                const response = await fetch(`${API_URL}/history`, {
                    headers: { Authorization: `Bearer ${token}` },
                    signal: controller.signal,
                });
                const result = await response.json();

                if (!response.ok || !Array.isArray(result.message)) {
                    throw new Error(result.message || 'No se pudo cargar el historial');
                }

                setHistory(result.message);
            } catch (loadError) {
                if (loadError.name !== 'AbortError') {
                    setError(loadError.message || 'No se pudo cargar el historial');
                }
            }
        };

        loadHistory();
        return () => controller.abort();
    }, []);

    return (
        <>
            {error && <div className="alert alert-danger">{error}</div>}
            {!error &&
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Type</th>
                            <th>Description</th>
                            <th>Value</th>
                        </tr>
                    </thead>

                    <tbody>
                        {history.map((item, index) => (
                            <tr key={item.change_id}>
                                <td>{index + 1}</td>
                                <td>{item.change_type}</td>
                                <td>{item.change_desc}</td>
                                <td>{item.change_value}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            }
        </>
    );
}

export default table;