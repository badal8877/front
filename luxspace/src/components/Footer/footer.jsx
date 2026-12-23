import "./footer.css";
import facebookIcon from "../../assets/footer/facebook.png";
import xIcon from "../../assets/footer/twitter.png";
import instagramIcon from "../../assets/footer/instagram.png";
import linkedinIcon from "../../assets/footer/linkedin.png";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-divider"></div>

        <div className="footer-content">
          <div className="footer-socials">
            <span className="follow-text">Follow us</span>

            <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer">
              <img src={facebookIcon} alt="" />
            </a>

            <a href="https://x.com/" aria-label="X" target="_blank" rel="noreferrer">
              <img src={xIcon} alt="" />
            </a>

            <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer">
              <img src={instagramIcon} alt="" />
            </a>

            <a href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <img src={linkedinIcon} alt="na" />
            </a>
          </div>

          <a href="/privacy-policy" className="privacy-link">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
