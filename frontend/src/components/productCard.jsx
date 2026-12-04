import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function ProductCard({ product, item, userType, roleLoading, onAdd }) {
    const productData = product || item;

    return (
        <Card className="product-card">
            <Card.Img variant="top" src={productData.img_url} />
            <Card.Body>
                <Card.Title>{productData.product_name}</Card.Title>
                <Card.Text>{productData.description || productData.product_desc}</Card.Text>
                <div className="horizontal">
                    {roleLoading ? null : userType === 'marketing' ? (
                        <Button as={Link} to="/form" variant="warning">Edit</Button>
                    ) : onAdd ? (
                        <Button variant="primary" onClick={() => onAdd(productData)}>
                            Add in cart
                        </Button>
                    ) : null}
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