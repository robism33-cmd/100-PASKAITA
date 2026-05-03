import { Container, Row, Col } from "react-bootstrap";
import "./Feedback.scss";

const Feedback = ({ title, feedbackItems = [] }) => {
  return (
    <section id="testimonials" className="feedback">
      <Container>
        <Row className="text-center mb-5">
          <Col>
            <h1 className="feedback__title">{title}</h1>
          </Col>
        </Row>

        <Row>
          {feedbackItems.map((item, index) => (
            <Col key={index} md={4} className="feedback__col">
              <div className="feedback__card">
                <div className="feedback__avatar">
                  <img
                    src={item.url}
                    alt={item.client}
                    className="feedback__avatar-img"
                  />
                </div>

                <p className="feedback__text">"{item.text}"</p>
                <h4 className="feedback__client">{item.client}</h4>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Feedback;
