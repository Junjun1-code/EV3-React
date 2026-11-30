import Cards from './productCard.jsx'

function Carro(carro) {
    return (
        <div className='page-shell main-page'>
            {carro.map((item) => (
                <Cards key={item.product_id} item={item} />
            ))}
        </div>
    );
}

export default Carro;