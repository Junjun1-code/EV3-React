import { Pages } from '../miApi.js'
import HomeCard from './homeCard.jsx'
import { useEffect, useState } from 'react'
import { authClient } from '../../auth'

export function Home() {
  const [role, setRole] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  
  useEffect(() => {
    const controller = new AbortController()

    const loadRole = async () => {
      try {
        const { data, error: sessionError } = await authClient.getSession()
        if (sessionError) throw sessionError

        const token = data?.session?.token
        if (!token) throw new Error('Debes iniciar sesión para cargar tus secciones')

        const response = await fetch('http://localhost:3000/user/me/role', {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal
        })
        const result = await response.json()

        if (!response.ok || !result.status) {
          throw new Error(result.message || 'No se pudo obtener el rol del usuario')
        }

        setRole(result.role)
      } catch (loadError) {
        if (loadError.name !== 'AbortError') {
          setError(loadError.message || 'No se pudo obtener el rol del usuario')
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadRole()
    return () => controller.abort()
  }, [])

  if (loading) return <p>Cargando secciones...</p>

  return (
    <>
      <div>
        <h1 className="Center"> Welcome! </h1>


        <div className='page-shell main-page'>
          {Pages.map((item) => (
            <HomeCard key={item.id} item={item} role={role} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Home