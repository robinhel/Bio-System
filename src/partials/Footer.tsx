import { Container, Row, Col } from "react-bootstrap";
import { logoFacebook, logoInstagram, logoLinkedin, logoX } from "ionicons/icons";
import { IonIcon } from "@ionic/react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
<<<<<<< HEAD
    <footer className="site-footer">

=======
    <footer className='footer'>
      <Container>
        <Row className="footer-logo-row">
          <Col xs="auto">
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
              <IonIcon icon={logoFacebook} />
            </a>
          </Col>
          <Col xs="auto">
            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
              <IonIcon icon={logoTwitter} />
            </a>
          </Col>
          <Col xs="auto">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
              <IonIcon icon={logoInstagram} />
            </a>
          </Col>
          <Col xs="auto">
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
              <IonIcon icon={logoLinkedin} />
            </a>
          </Col>
        </Row>
      </Container>
      <Container>
        <Row className="footer-link-row">
          <Col xs="auto"><Link to="/">Hem</Link></Col>
          <Col xs="auto"><Link to="/about-us">Om Oss</Link></Col>
          <Col xs="auto"><Link to="/team">Teamet</Link></Col>
          <Col xs="auto"><Link to="/contact">Kontakta oss</Link></Col>
        </Row>
      </Container>
>>>>>>> origin/main
      <Container fluid>
        
        <Row className="justify-content-start footer-socials">

          <Col xs={12} md="auto" className="footer-section text-start">
            <div className="social-heading-and-icons">
              <h5 className="footer-title">Sociala medier</h5>
              <div className="social-stack text-start">
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
                  <IonIcon icon={logoFacebook} size="large" />
                </a>
                <a href="https://x.com/" target="_blank" rel="noopener noreferrer">

                  <IonIcon icon={logoX} size="large" />
                </a>
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">

                  <IonIcon icon={logoInstagram} size="large" />
                </a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">

                  <IonIcon icon={logoLinkedin} size="large" />
                </a>
              </div>
            </div>
          </Col>

          <Col xs={12} md="auto" className="footer-section">
            <h5 className="footer-title">Information</h5>
            <div className="nav-stack">
              <Link to="/">Hem</Link>
              <Link to="/about-us">Om Bio Borgen</Link>
              <Link to="/team">Teamet</Link>
              <Link to="/contact">Kontakta oss</Link>
            </div>
          </Col>

          <Col xs={12} md="auto" className="footer-section">
            <h5 className="footer-title">För Företag</h5>
            <div className="nav-stack">
              <Link to="">Företagsbiljetter</Link>
              <Link to="">Möten & event</Link>
              <Link to="">Bioreklam</Link>
              <Link to="">Föreningsbiljetten</Link>
            </div>
          </Col>
          
          <Col xs={12} md="auto" className="footer-section">
            <h5 className="footer-title"></h5> 

          </Col>


        </Row>

        <hr className="H-line" />

        <Row>
<<<<<<< HEAD
          <Col className="Logo text-start">
             ♖ Bio Borgen
          </Col>
          <Col className="copyright text-end">
=======
          <Col className="footer-copyright-row">
>>>>>>> origin/main
            © {new Date().getFullYear()} Bio Borgen | All Rights Reserved
          </Col>
        </Row>

      </Container>
    </footer>
  );
}