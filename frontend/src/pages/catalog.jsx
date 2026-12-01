import Catalog from '../components/Catalog.jsx'

function App({ onAdd }){
    return (
        <Catalog onAdd={onAdd} />
    )
}
export default App