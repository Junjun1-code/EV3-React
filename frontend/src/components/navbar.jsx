import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import CartIcon from '../assets/cart.png'

function NavBar({ session, user }) {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="/">Artico</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/catalog">Catalog</Nav.Link>
              <NavDropdown.Divider />
              { cart === null || length(cart) === 0 ? (
              <Nav.link href="/cart">
                Cart <img src={CartIcon}></img>
              </Nav.link>
              ) : (
                <Nav.link disabled>
                  Cart
                </Nav.link>
              )}
            
            {!session || !user ? (
              <Nav.Link href="/auth/sign-in">Log in</Nav.Link>
            ) : (
              <Nav.Link
                href={`/account/settings/${encodeURIComponent(user.id)}`}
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