import { Navbar, Nav, Container } from "react-bootstrap";

const Navigation = ({ title, navItems = [] }) => {
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand href="#home">{title}</Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto" navbarScroll>
            {navItems.map((item, index) => (
              <Nav.Link key={index} href={`#${item}`}>
                {item}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
