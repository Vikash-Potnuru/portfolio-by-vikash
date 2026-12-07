import "./index.css";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <a className="footer-logo" href="#home">VIKASH<span>.</span></a>
        <p>Designed & built by Vikash Potnuru</p>
        <a className="back-to-top" href="#home">Back to top ↑</a>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Vikash Potnuru. All rights reserved.</div>
    </footer>
  );
}
export default Footer;
