import { Container, Row, Col } from "react-bootstrap";
import "./Gallery.scss";

const Gallery = ({ title, description, galleryItems = [] }) => {
  return (
    <section className="gallery" id="gallery">
      <Container>
        <Row className="text-center mb-5">
          <Col>
            <h1 className="gallery__main-title">{title}</h1>
            <p className="gallery__main-description">{description}</p>
          </Col>
        </Row>

        <Row>
          {galleryItems.map((item, index) => (
            <Col key={index} md={4} className="gallery__col">
              <img src={item.url} alt={item.title} className="gallery__image" />
              <div className="gallery__details">
                <h3 className="gallery__title">{item.title}</h3>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Gallery;
