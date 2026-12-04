import Cards from './productCard.jsx'
import Button from 'react-bootstrap/Button';

function Carro({ carro = [], onRemove }) {
    const cartItems = Array.isArray(carro) ? carro : [];

    return (
        <div className='page-shell cart-page'>
            {cartItems.length === 0 ? (
                <p>The cart is empty.</p>
            ) : (
                cartItems.map((item) => (
                    <div className="cart-item" key={item.product_id}>
                        <Cards item={item} />
                        <p>Quantity: {item.quantity || 1}</p>
                        {onRemove && (
                            <Button variant="danger" onClick={() => onRemove(item.product_id)}>
                                Remove
                            </Button>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}

export default Carro;