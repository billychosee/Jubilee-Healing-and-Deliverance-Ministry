export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-container">
        <div className="footer-left">
          <a href="#top" className="footer-logo" aria-label="Home">
            <img src="/JIM_lOGO.png" alt="Jubilee Healing and Deliverance Ministry logo" className="footer-logo-img" />
          </a>
          <div className="footer-address">
            <p>123 Church St. #23A</p>
            <p>Dallas, Texas 44635</p>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <a href="#top">Home</a>
            <a href="#history">Our History</a>
            <a href="#journey">Our Journey</a>
          </div>
          <div className="footer-col">
            <a href="#vision">Our Vision</a>
            <a href="#contact">Contact Us</a>
          </div>
        </div>

        <div className="footer-right">
          <div className="footer-contact">
            <p>+1 (214) 636-4032</p>
            <p>afmda@gmail.com</p>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; 2026 Jubilee_Healing. All rights reserved.</p>
      </div>
    </footer>
  );
}
