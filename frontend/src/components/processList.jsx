import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import { authClient } from '../../auth';

const API_URL = 'http://localhost:3000';

async function getNeonToken() {
    const { data, error } = await authClient.getSession();
    if (error) throw error;

    const token = data?.session?.token;
    if (!token) throw new Error('No hay una sesión autenticada de Neon');

    return token;
}

function ProcessList() {
    const [processes, setProcesses] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();

        const loadProcesses = async () => {
            try {
                const token = await getNeonToken();
                const response = await fetch(`${API_URL}/process`, {
                    headers: { Authorization: `Bearer ${token}` },
                    signal: controller.signal,
                });
                const result = await response.json();

                if (!response.ok || !Array.isArray(result.message)) {
                    throw new Error(result.message || 'No se pudieron cargar los procesos');
                }

                setProcesses(result.message);
            } catch (loadError) {
                if (loadError.name !== 'AbortError') {
                    setError(loadError.message || 'No se pudieron cargar los procesos');
                }
            }
        };

        loadProcesses();
        return () => controller.abort();
    }, []);

    const changeProcessState = async (process, state) => {
        setError('');

        try {
            const token = await getNeonToken();
            const headers = {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            };
            const updateResponse = await fetch(`${API_URL}/process/${process.process_id}`, {
                method: 'PUT',
                headers,
                body: JSON.stringify({
                    process_name: process.process_name,
                    process_class: process.process_class,
                    process_state: state,
                }),
            });
            const updateResult = await updateResponse.json();

            if (!updateResponse.ok) {
                throw new Error(updateResult.message || 'No se pudo actualizar el proceso');
            }

            setProcesses((current) => current.map((item) => (
                item.process_id === process.process_id
                    ? { ...item, process_state: state }
                    : item
            )));

            const value = state === 'on' ? 'On' : 'Off';
            const action = state === 'on' ? 'activado' : 'desactivado';
            const historyResponse = await fetch(`${API_URL}/history`, {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    change_type: state === 'on' ? 'Activación de proceso' : 'Desactivación de proceso',
                    change_desc: `Se ha ${action} el proceso con ID ${process.process_id}`,
                    change_value: value,
                }),
            });
            const historyResult = await historyResponse.json();

            if (!historyResponse.ok) {
                throw new Error(historyResult.message || 'No se pudo guardar el historial');
            }
        } catch (requestError) {
            setError(requestError.message || 'No se pudo actualizar el proceso');
        }
    };

    return (
        <div className="page-shell table-page">
            {error && <p role="alert">{error}</p>}
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Class</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {processes.map((process, index) => (
                        <tr key={process.process_id}>
                            <td>{index + 1}</td>
                            <td>{process.process_name}</td>
                            <td>{process.process_class}</td>
                            {process.process_state === "Activo" ? (
                                <td>On</td>
                            ) : (
                                <td>Off</td>
                            )}
                            <td>
                                <Button
                                    onClick={() => changeProcessState(
                                        process,
                                        process.process_state === 'on' ? 'off' : 'on'
                                    )}
                                >
                                    {process.process_state === 'on' ? 'Desactivar' : 'Activar'}
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
}

export default ProcessList;
