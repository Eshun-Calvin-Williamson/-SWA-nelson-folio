import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="img-con">
        <div className="img-h">
          {/* Replace with your actual background image */}
          {/* <img src="/images/hero-bg.jpg" alt="tech workspace" /> */}
        </div>
        <div className="txt-h">
          <div className="bd-txt">Complete Hardware Solutions for Your Business</div>
          <div className="sml-txt">
            From security systems to smart home technology, we provide cutting-edge IT hardware solutions 
            tailored to homes, offices, schools, and businesses across Ghana.
          </div>
        </div>
        <div className="btn-h">
            <Link to={'/solution'}>
          <button className="text-blue bg-black" type="button">
            Explore Solutions
          </button>
          </Link>
          <Link to={'/contact'}>
          <button type="button">Get in Touch</button>
          </Link>
        </div>

         <div className="cards">
        <div className="bx">Security</div>
        <div className="bx">Networking</div>
        <div className="bx">Computers</div>
        <div className="bx">Mobile Tech</div>
        <div className="bx">IT Services</div>
      </div>
      </div>

      {/* Icon Cards Section */}
     

      {/* Priority Solutions Section */}
      <div className="p-con">
        <div className="mm-txt">
          <div className="txt-pm">Our Priority Solutions</div>
          <div className="txt-ps">
            High-demand products with recurring revenue from installation services, maintenance, and accessories
          </div>
        </div>

        <div className="works-grid">
          <div className="work-1">
            <div className="wk-txt">
              <div className="wk-t">CCTV Camera Systems</div>
              <div className="wk-t1">Complete camera systems with installation services</div>
            </div>
          </div>

          <div className="work-1">
            <div className="wk-txt">
              <div className="wk-t">Networking Equipment</div>
              <div className="wk-t1">Routers, Wi-Fi systems, and connectivity solutions</div>
            </div>
          </div>

          <div className="work-1">
            <div className="wk-txt">
              <div className="wk-t">Laptop & PC Sales</div>
              <div className="wk-t1">Sales and servicing for all computer needs</div>
            </div>
          </div>

          <div className="work-1">
            <div className="wk-txt">
              <div className="wk-t">Laptop & PC Sales</div>
              <div className="wk-t1">Sales and servicing for all computer needs</div>
            </div>
          </div>

          <div className="work-1">
            <div className="wk-txt">
              <div className="wk-t">Laptop & PC Sales</div>
              <div className="wk-t1">Sales and servicing for all computer needs</div>
            </div>
          </div>

          <div className="work-1">
            <div className="wk-txt">
              <div className="wk-t">Power Solutions</div>
              <div className="wk-t1">Phone accessories and backup power systems</div>
            </div>
          </div>
        </div>
      </div>

      {/* Get in Touch Section */}
      <div className="i-cm">
        <div className="txt-cm">
          <div className="i-txt-b">Get in Touch</div>
          <div className="i-txt-s">
            Ready to upgrade your hardware? Contact us for expert consultation and competitive pricing.
          </div>
        </div>

        <div className="c-info">
          <div className="c-grid"></div>
          <div className="c-grid">l</div>
          <div className="c-grid"></div>
        </div>

        <div className="c-box">
          <div className="box">
           
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;