import { Container, Row, Col } from "react-bootstrap";
import * as icons from "react-icons/hi";
import "./Services.scss";

const Services = ({ title, description, serviceItems = [] }) => {
  return (
    <section id="services" className="services">
      <Container>
        <Row className="text-center mb-5">
          <Col>
            <h1 className="services__title">{title}</h1>
            <p className="services__description">{description}</p>
          </Col>
        </Row>

        <Row>
          {serviceItems.map((item, index) => {
            const Icon = icons[item.icon];

            return (
              <Col key={index} md={4} className="services__col text-center">
                <div className="services__icon-wrapper">
                  {Icon ? <Icon size={40} /> : <span>❌</span>}
                </div>

                <h3 className="services__subtitle">{item.title}</h3>
                <p className="services__text">{item.text}</p>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
};

export default Services;
