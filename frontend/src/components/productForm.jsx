import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getAuthHeaders } from '../utils/neonAuth.js';

function ProductForm() {
    const { productId } = useParams();
    const navigate = useNavigate();
    const [discount, setDiscount] = useState(false);
    const [product, setProduct] = useState({
        product_name: '',
        product_desc: '',
        price: '',
        discount: '',
        img_url: '',
        stock: '',
    });
    const [loading, setLoading] = useState(Boolean(productId));
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!productId) {
            setProduct({
                product_name: '',
                product_desc: '',
                price: '',
                discount: '',
                img_url: '',
                stock: '',
            });
            setDiscount(false);
            setLoading(false);
            return undefined;
        }

        const controller = new AbortController();
        const loadProduct = async () => {
            setLoading(true);
            setError('');
            try {
                const response = await fetch(`http://localhost:3000/catalog/${productId}`, {
                    signal: controller.signal,
                });
                const result = await response.json();
                const productData = result.message;

                if (!response.ok || !result.status || !productData) {
                    throw new Error(result.message || 'No se pudo cargar el producto');
                }

                setProduct({
                    product_name: productData.product_name ?? '',
                    product_desc: productData.product_desc ?? productData.description ?? '',
                    price: productData.price ?? '',
                    discount: productData.discount ?? '',
                    img_url: productData.img_url ?? '',
                    stock: productData.stock ?? '',
                });
                setDiscount(
                    productData.discount !== null &&
                    productData.discount !== undefined &&
                    productData.discount !== ''
                );
            } catch (loadError) {
                if (loadError.name !== 'AbortError') {
                    setError(loadError.message || 'No se pudo cargar el producto');
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        };

        loadProduct();
        return () => controller.abort();
    }, [productId]);

    const updateField = (event) => {
        const { name, value } = event.target;
        setProduct((currentProduct) => ({ ...currentProduct, [name]: value }));
    };

    const saveProduct = async (event) => {
        event.preventDefault();
        setSaving(true);
        setError('');

        try {
            const headers = await getAuthHeaders();
            const response = await fetch(
                productId
                    ? `http://localhost:3000/catalog/${productId}`
                    : 'http://localhost:3000/catalog',
                {
                    method: productId ? 'PUT' : 'POST',
                    headers: { ...headers, 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        product_name: product.product_name.trim(),
                        product_desc: product.product_desc.trim(),
                        price: Number(product.price),
                        discount: discount && product.discount !== '' ? Number(product.discount) : null,
                        img_url: product.img_url.trim(),
                        stock: Number(product.stock),
                    }),
                }
            );
            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(result.message || 'No se pudo guardar el producto');
            }

            navigate('/catalog');
        } catch (saveError) {
            setError(saveError.message || 'No se pudo guardar el producto');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <p>Cargando producto...</p>;

    return (
        <Form className="page-shell form-page" onSubmit={saveProduct}>
            <h1>{productId ? 'Editar producto' : 'Agregar producto'}</h1>
            {error && <p role="alert">{error}</p>}
            <Form.Group className="mb-3" controlId="formBasicName">
                <Form.Label>Product Name</Form.Label>
                <Form.Control name="product_name" value={product.product_name} onChange={updateField} required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicDescription">
                <Form.Label>Product Description</Form.Label>
                <Form.Control as="textarea" name="product_desc" value={product.product_desc} onChange={updateField} required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPrice">
                <Form.Label>Product price</Form.Label>
                <Form.Control type="number" name="price" min="1000" step="1" value={product.price} onChange={updateField} required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicCheckbox">
                <Form.Check
                    type="checkbox"
                    label="Product in discount?"
                    checked={discount}
                    onChange={(event) => setDiscount(event.target.checked)}
                />
            </Form.Group>
            {discount && (
                <Form.Group className="mb-3" controlId="formBasicPriceDiscounted">
                    <Form.Label>Discount price</Form.Label>
                    <Form.Control type="number" name="discount" min="1000" step="1" value={product.discount} onChange={updateField} required />
                </Form.Group>
            )}

            <Form.Group className="mb-3" controlId="formBasicImage">
                <Form.Label>Image URL</Form.Label>
                <Form.Control type="url" name="img_url" value={product.img_url} onChange={updateField} required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicStock">
                <Form.Label>Stock</Form.Label>
                <Form.Control type="number" name="stock" min="1" step="1" value={product.stock} onChange={updateField} required />
            </Form.Group>

            <Button variant="primary" type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save'}
            </Button>
        </Form>
    );
}

export default ProductForm;