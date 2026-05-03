import { Row } from "react-bootstrap";
import "./Header.scss";

const Header = (props) => {
  return (
    <header className="header">
      <div className="header--overlay">
        <container>
          <Row className="header__details">
            <h1 className="header__title">{props.title}</h1>
          </Row>
          <Row className="justify-content-center">
            <p className="header__subtitle">{props.subtitle}</p>
          </Row>
          <Row className="justify-content-center">
            <button className="header__button">{props.buttonText}</button>
          </Row>
        </container>
      </div>
    </header>
  );
};
export default Header;
