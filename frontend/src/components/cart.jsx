import Cards from './productCard.jsx'

function Carro({ carro = [], onRemove }) {
    const cartItems = Array.isArray(carro) ? carro : [];

    return (
        <div className='page-shell cart-page'>
            {cartItems.length === 0 ? (
                <p>The cart is empty.</p>
            ) : (
                cartItems.map((item) => (
                    <div className="cart-item" key={item.product_id}>
                        <Cards
                            item={item}
                            inCart
                            quantity={item.quantity || 1}
                            onRemove={onRemove}
                        />
                    </div>
                ))
            )}
        </div>
    );
}

export default Carro;