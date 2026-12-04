import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';


function NavBar({ session, user, carro = [] }) {
  const cartItems = Array.isArray(carro) ? carro : [];

  return (
    <Navbar expand="lg" className="bg-body-tertiary site-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/">Artico</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/catalog">Catalog</Nav.Link>
              <NavDropdown.Divider />
              <Nav.Link as={Link} to="/cart">
                Cart 🛒{cartItems.length > 0 ? ` (${cartItems.length})` : ''}
              </Nav.Link>
            
            {!session || !user ? (
              <Nav.Link as={Link} to="/auth/sign-in">Log in</Nav.Link>
            ) : (
              <Nav.Link
                as={Link}
                to={`/account/settings/${encodeURIComponent(user.id)}`}
              >
                {user.name || user.email}
              </Nav.Link>
            ) }

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;