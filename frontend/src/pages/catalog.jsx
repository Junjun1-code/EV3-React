import Catalog from '../components/catalog.jsx'

function App({ onAdd }){
    return (
        <Catalog onAdd={onAdd} />
    )
}
export default App