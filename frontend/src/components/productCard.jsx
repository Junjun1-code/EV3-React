import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function ProductCard({ product, item, userType, onAdd }) {
    const productData = product || item;

    return (
        <Card className="product-card">
            <Card.Img variant="top" src={productData.img_url} />
            <Card.Body>
                <Card.Title>{productData.product_name}</Card.Title>
                <Card.Text>{productData.description || productData.product_desc}</Card.Text>
                <div className="horizontal">
                    {userType === 'marketing' ? (
                        <Button as={Link} to="/form" variant="warning">Edit</Button>
                    ) : onAdd ? (
                        <Button variant="primary" onClick={() => onAdd(productData)}>
                            Add in cart
                        </Button>
                    ) : null}
                    <div className="vertical">
                        {productData.discount ? (
                            <p className="discount">${productData.discount}</p>
                        ) : null}
                        <p className="price">${productData.price}</p>
                    </div>
                </div>
            </Card.Body>
        </Card>
    );
}

export default ProductCard;