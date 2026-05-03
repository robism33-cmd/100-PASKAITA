import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import "./Contacts.scss";

const Contacts = ({ title, description, contactInfo = {} }) => {
  return (
    <section id="contact" className="contacts">
      <Container>
        <Row className="text-center mb-5">
          <Col>
            <h1 className="contacts__title">{title}</h1>
            <p className="contacts__description">{description}</p>
          </Col>
        </Row>

        <Row className="justify-content-center text-center mb-4">
          <Col md={4}>
            <h3>{contactInfo.title}</h3>
            <p>{contactInfo.address}</p>
            <p>{contactInfo.email}</p>
            <p>{contactInfo.phone}</p>
          </Col>
        </Row>

        {/* 🔥 Social Icons */}
        <Row className="justify-content-center">
          <Col xs="auto">
            <a href="#" className="contacts__icon">
              <FaFacebookF />
            </a>
          </Col>

          <Col xs="auto">
            <a href="#" className="contacts__icon">
              <FaInstagram />
            </a>
          </Col>

          <Col xs="auto">
            <a href="#" className="contacts__icon">
              <FaLinkedinIn />
            </a>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contacts;
