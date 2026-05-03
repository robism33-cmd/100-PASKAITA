import * as icons from "react-icons/hi";
import { Container, Row, Col } from "react-bootstrap";
import "./features.scss";
const Features = (props) => {
  return (
    <div id="features" className="feature">
      <Container>
        <h1 className="feature__title">{props.title}</h1>
        <Row>
          {props.featureItems.map((item, index) => (
            <Col key={index} md={3} className="feature__col">
              <span className="feature__icon">{icons[item.icon]()}</span>
              <h3 className="features__title">{item.title}</h3>
              <p className="feature__text">{item.text}</p>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};
export default Features;
