import Home from '../components/home.jsx'

function App({ role, roleLoading }){
    return (
        <Home role={role} roleLoading={roleLoading} />
    )
}
export default App