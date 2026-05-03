import { Container, Row, Col } from "react-bootstrap";
import "./Team.scss";

const Team = ({ title, description, teamMembers = [] }) => {
  return (
    <section id="team" className="team">
      <Container>
        <Row className="text-center mb-5">
          <Col>
            <h1 className="team__title">{title}</h1>
            <p className="team__description">{description}</p>
          </Col>
        </Row>

        <Row>
          {teamMembers.map((member, index) => (
            <Col md={3} sm={6} xs={12} key={index} className="team__member">
              <div className="team__card">
                <img
                  src={member.url}
                  alt={member.name}
                  className="team__image"
                />
                <h3 className="team__name">{member.name}</h3>
                <p className="team__role">{member.role}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Team;
