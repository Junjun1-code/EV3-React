import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { getAuthHeaders } from '../utils/neonAuth.js';

function ProductCard({
    product,
    item,
    userType,
    roleLoading,
    onAdd,
    onDelete,
    inCart = false,
    quantity,
    onRemove,
}) {
    const productData = product || item;
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState('');

    const deleteProduct = async () => {
        if (!window.confirm(`¿Eliminar "${productData.product_name}"?`)) return;

        setDeleting(true);
        setError('');
        try {
            const headers = await getAuthHeaders();
            const response = await fetch(`http://localhost:3000/catalog/${productData.product_id}`, {
                method: 'DELETE',
                headers,
            });
            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(result.message || 'No se pudo eliminar el producto');
            }

            onDelete(productData.product_id);
        } catch (deleteError) {
            setError(deleteError.message || 'No se pudo eliminar el producto');
        } finally {
            setDeleting(false);
        }
    };

    return (
        <Card className="product-card">
            <Card.Img variant="top" src={productData.img_url} />
            <Card.Body>
                <Card.Title>{productData.product_name}</Card.Title>
                <Card.Text>{productData.description || productData.product_desc}</Card.Text>
                {error && <p role="alert">{error}</p>}
                <div className="horizontal">
                    {inCart ? (
                        <div className="cart-card-controls">
                            <span className="cart-quantity">Quantity: {quantity}</span>
                            {onRemove && (
                                <Button
                                    variant="danger"
                                    onClick={() => onRemove(productData.product_id)}
                                >
                                    Remove
                                </Button>
                            )}
                        </div>
                    ) : (
                        <>
                            {!roleLoading && userType === 'marketing' && (
                                <>
                                    <Button
                                        as={Link}
                                        to={`/form/${productData.product_id}`}
                                        variant="warning"
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        variant="danger"
                                        onClick={deleteProduct}
                                        disabled={deleting}
                                    >
                                        {deleting ? 'Deleting...' : 'Remove'}
                                    </Button>
                                </>
                            )}
                            {onAdd && (
                                <Button variant="primary" onClick={() => onAdd(productData)}>
                                    Add in cart
                                </Button>
                            )}
                        </>
                    )}

                    {productData.discount ? (
                        <div className="vertical">
                            <p className="discount">${productData.price}</p>
                            <p className="price">${productData.discount}</p>
                        </div>
                    ) : (
                        <p className="price">${productData.price}</p>
                    )}
                </div>
            </Card.Body>
        </Card>
    );
}

export default ProductCard;