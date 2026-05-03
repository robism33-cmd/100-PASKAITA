import { Container, Row, Col } from "react-bootstrap";
import "./About.scss";
import aboutImage from "../../assets/about.jpg";
import { HiCheck } from "react-icons/hi";

const About = ({ title, description, whyUsTitle, whyUsItems = [] }) => {
  return (
    <section id="about" className="about">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <img src={aboutImage} alt="About Us" className="about__image" />
          </Col>

          <Col md={6}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                padding: "20px",
                flexwrap: "wrap",
              }}
            >
              <h1 className="about__title">{title}</h1>
              <p className="about__description">{description}</p>

              <h3 className="about__subtitle">{whyUsTitle}</h3>

              <Row>
                {whyUsItems.map((item, index) => (
                  <Col sm={6} key={index} className="about__col">
                    <HiCheck className="about__icon" />
                    <span className="about__item">{item}</span>
                  </Col>
                ))}
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
