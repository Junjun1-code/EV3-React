import ProductCard from './productCard.jsx';
import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';

function Catalogo({ userType, roleLoading, onAdd }) {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState('');

    const removeProduct = (productId) => {
        setProducts((currentProducts) =>
            currentProducts.filter((product) => product.product_id !== productId)
        );
    };

    useEffect(() => {
        const controller = new AbortController();

        const loadProducts = async () => {
            try {
                const response = await fetch('http://localhost:3000/catalog', {
                    signal: controller.signal,
                });
                const data = await response.json();

                if (!response.ok || data.status === false) {
                    throw new Error(
                        typeof data.message === 'string'
                            ? data.message
                            : 'No se pudieron cargar los productos'
                    );
                }

                const productList = Array.isArray(data) ? data : data.message;
                if (!Array.isArray(productList)) {
                    throw new Error('La respuesta del servidor no contiene una lista de productos');
                }

                setProducts(productList);
            } catch (loadError) {
                if (loadError.name !== 'AbortError') {
                    setError(loadError.message || 'No se pudieron cargar los productos');
                }
            }
        };

        loadProducts();
        return () => controller.abort();
    }, []);

    return (
        <div className="page-shell catalog-page">
            {error && <p role="alert">{error}</p>}
            {products.map((item) => (
                <ProductCard
                    key={item.product_id}
                    product={item}
                    userType={userType}
                    roleLoading={roleLoading}
                    onAdd={onAdd}
                    onDelete={removeProduct}
                />
            ))}
            {!roleLoading && userType === 'marketing' && (
                <Button as={Link} to="/form" variant="primary">New product</Button>
            )}
        </div>
    );
}

export default Catalogo;