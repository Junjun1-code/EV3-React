import { Pages } from '../miApi.js'
import HomeCard from './homeCard.jsx'

export function Home({ role, roleLoading }) {
  if (roleLoading) return <p>Cargando secciones...</p>

  return (
    <div className="page-shell main-page">
      <h1>¡Bienvenido!</h1>
      {Pages.map((item) => (
        <HomeCard key={item.id} item={item} role={role} />
      ))}
    </div>
  );
}

export default Home
