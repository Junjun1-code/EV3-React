// Librerias de Vite
import { useEffect, useState } from 'react'
import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import './App.css'

// Vistas/paginas
import Catalog from './pages/catalog'
import Process from './pages/process_list.jsx'
import Users from './pages/user_list.jsx'
import Carro from './pages/cart.jsx'
import Form from './pages/form.jsx'
import Home from './pages/home.jsx';
import History from './pages/history.jsx'
import { Auth } from './pages/auth';
import { Account } from './pages/account';

// Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

// Componentes
import Footer from "./components/footer.jsx"
import Nav from "./components/navbar.jsx"

// Auth / NeonDB
import { authClient } from '../auth';

function App() {
  const [carro, setCarro] = useState([])
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [roleLoading, setRoleLoading] = useState(true);
  const [roleError, setRoleError] = useState('');
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  const addToCart = (product) => {
    setCarro((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.product_id === product.product_id
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.product_id === product.product_id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCarro((currentCart) =>
      currentCart.filter((item) => item.product_id !== productId)
    );
  };

  useEffect(() => {
    const controller = new AbortController();

    const loadUserRole = async () => {
      setRoleLoading(true);
      setRoleError('');

      try {
        const { data, error } = await authClient.getSession();
        if (error) throw error;
        if (controller.signal.aborted) return;

        const currentSession = data?.session ?? null;
        const currentUser = data?.user ?? null;
        setSession(currentSession);
        setUser(currentUser);

        const token = currentSession?.token;
        if (!token) {
          setRole(null);
          return;
        }

        const response = await fetch('http://localhost:3000/user/me/role', {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        });
        const result = await response.json();
        if (controller.signal.aborted) return;

        if (!response.ok || !result.status) {
          throw new Error(result.message || 'No se pudo obtener el rol del usuario');
        }

        setRole(result.role);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setRole(null);
          setRoleError(loadError.message || 'No se pudo obtener el rol del usuario');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          setRoleLoading(false);
        }
      }
    };

    loadUserRole();
    return () => controller.abort();
  }, [location.pathname]);

  if (loading) return <div>Loading...</div>;

  const formElement = roleLoading
    ? <p>Cargando permisos...</p>
    : role === 'marketing'
      ? <Form />
      : <Navigate to="/catalog" replace />;

  return (
    <>
      <Nav session={session} user={user} carro={carro} />
      
      <main className="app-content">
        {roleError && <p role="alert">{roleError}</p>}
        <Routes>
          <Route path="/" element={<Home role={role} roleLoading={roleLoading} />} />
          <Route path="/auth/:pathname" element={<Auth />} />
          <Route path="/account/:pathname/:userId?" element={<Account />} />
          <Route path="/catalog" element={<Catalog onAdd={addToCart} userType={role} roleLoading={roleLoading} />} />
          <Route path="/process" element={<Process />} />
          <Route path="/user" element={<Users />} />
          <Route path="/cart" element={<Carro carro={carro} onRemove={removeFromCart} />} />
          <Route path="/form" element={formElement} />
          <Route path="/form/:productId" element={formElement} />
          <Route path="/history" element={<History />} />
        </Routes>
      </main>
      
      <Footer />
    </>
  )
}

export default App
