import Catalog from '../components/catalog.jsx'

function App({ onAdd, userType, roleLoading }){
    return (
        <Catalog onAdd={onAdd} userType={userType} roleLoading={roleLoading} />
    )
}
export default App