import Carro from '../components/cart.jsx'

function App({ carro, onRemove }){
    return (
        <Carro carro={carro} onRemove={onRemove} />
    )
}
export default App