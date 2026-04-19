import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';


function Header() {
  return (
    <Navbar
      fixed="top"                    
      bg="dark"                     
      variant="dark"                 
      expand="lg"                    
      className="shadow-sm"          
    >
      <Container fluid="xxl">        
        <Navbar.Brand 
          href="/" 
          className="fw-bold fs-4"  
        >
          STUDIO C
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">    
            <Nav.Link href="/" className="px-3">
              Home
            </Nav.Link>
            <Nav.Link href="/solution" className="px-3">
              Solutions
            </Nav.Link>
            <Nav.Link href="/contact" className="px-3">
              Contact
            </Nav.Link>

            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;