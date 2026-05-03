import { Container } from "react-bootstrap";
import "./Footer.scss";
const Footer = ({ title }) => {
  return (
    <footer className="footer">
      <Container className="text-center">
        <h3> {title}. All rights reserved.</h3>
      </Container>
    </footer>
  );
};

export default Footer;
