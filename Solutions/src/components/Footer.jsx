import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white-50">
      <div className="container py-5 py-lg-5">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-5">
          {/* Brand / About */}
          <div className="col">
            <Link to="/" className="d-flex align-items-center mb-3 text-white text-decoration-none">
              {/* <img
                src=",,,"       
                alt="JOMACS Logo"
                className="me-2"
                style={{ height: "40px", width: "auto" }}
              /> */}
              <span className="fs-4 fw-bold">STUDIO C </span>
            </Link>
            <p className="small">
              Your trusted partner for IT hardware solutions in Ghana.  
              Quality products, expert service — from security to smart homes.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col">
            <h5 className="text-white mb-4">Quick Links</h5>
            <ul className="nav flex-column small">
              <li className="nav-item mb-2">
                <Link to="/" className="nav-link p-0 text-white-50 hover-text-white">
                  Home
                </Link>
              </li>
              <li className="nav-item mb-2">
                <Link to="/solutions" className="nav-link p-0 text-white-50 hover-text-white">
                  Solutions
                </Link>
              </li>
              <li className="nav-item mb-2">
                <Link to="/contact" className="nav-link p-0 text-white-50 hover-text-white">
                  Contact
                </Link>
              </li>
              <li className="nav-item mb-2">
                <Link to="/about" className="nav-link p-0 text-white-50 hover-text-white">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="col">
            <h5 className="text-white mb-4">Solutions</h5>
            <ul className="nav flex-column small">
              <li className="nav-item mb-2">
                <Link to="/security-surveillance" className="nav-link p-0 text-white-50 hover-text-white">
                  Security & Surveillance
                </Link>
              </li>
              <li className="nav-item mb-2">
                <Link to="/smart-home-devices" className="nav-link p-0 text-white-50 hover-text-white">
                  Smart Home Devices
                </Link>
              </li>
              <li className="nav-item mb-2">
                <Link to="/networking" className="nav-link p-0 text-white-50 hover-text-white">
                  Networking
                </Link>
              </li>
              <li className="nav-item mb-2">
                <Link to="/computers-peripherals" className="nav-link p-0 text-white-50 hover-text-white">
                  Computers & Peripherals
                </Link>
              </li>
            </ul>
          </div>

          {/* Company / Legal */}
          <div className="col">
            <h5 className="text-white mb-4">Company</h5>
            <ul className="nav flex-column small">
              <li className="nav-item mb-2">
                <a
                  href="https://www.jomacsit.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link p-0 text-white-50 hover-text-white"
                >
                  Main Site
                </a>
              </li>
              <li className="nav-item mb-2">
                <Link to="/privacy-policy" className="nav-link p-0 text-white-50 hover-text-white">
                  Privacy Policy
                </Link>
              </li>
              <li className="nav-item mb-2">
                <Link to="/terms" className="nav-link p-0 text-white-50 hover-text-white">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-4 border-secondary" />

        <div className="text-center small text-white-50">
          © {currentYear} STUDIO C Solutions. All rights reserved.
        </div>
      </div>
    </footer>
  );
}