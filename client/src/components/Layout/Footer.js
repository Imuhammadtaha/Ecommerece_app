import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <div className="footer">
       <div className="container-fluid text-center">
       <div className="row infos pt-5">
          <div className="col-md-3">

            <div className="d-block info">
            <h5 className=" care-foot">  INFORMATION</h5>

              <h6><Link to="/about"><small> ABOUT US </small></Link> </h6>
              <h6> <Link to="/contact"> <small>CONTACT US </small></Link></h6>
              <h6><Link to="/policy"><small>PRIVACY POLICY</small></Link></h6>
              <h6><Link to="/policy"><small>CAREER</small></Link></h6>
              <h6><Link to="/policy"><small>STORE LOCATOR</small></Link></h6>

            </div> 

          


           
          </div>
          <div className="col-md-3">
          <div className=" d-block">
            <h5 className="care-foot">CUSTOMER CARE</h5>

              <h6><Link to="/about"> <small> ABOUT US </small></Link> </h6>
              <h6> <Link to="/contact"><small> CONTACT US </small></Link></h6>
              <h6><Link to="/policy"><small> PRIVACY POLICY </small></Link></h6>
              <h6><Link to="/policy"><small>CAREER </small></Link></h6>
              <h6><Link to="/policy"><small> STORE LOCATOR </small></Link></h6>

            </div>
          </div>

          <div className="col-md-3">
          <div className=" d-block">
            <h5 className="care-foot">INFORMATION</h5>

              <h6><Link to="/about"> <small> ABOUT US </small></Link> </h6>
              <h6> <Link to="/contact"><small> CONTACT US </small></Link></h6>
              <h6><Link to="/policy"><small> PRIVACY POLICY </small></Link></h6>
              <h6><Link to="/policy"><small>CAREER </small></Link></h6>
              <h6><Link to="/policy"><small> STORE LOCATOR </small></Link></h6>

            </div>
          </div>

          <div className="col-md-3">
          <div className=" d-block">
            <h5 className="care-foot">CUSTOMER CARE</h5>

              <h6><Link to="/about"> <small> ABOUT US </small></Link> </h6>
              <h6> <Link to="/contact"><small> CONTACT US </small></Link></h6>
              <h6><Link to="/policy"><small> PRIVACY POLICY </small></Link></h6>
              <h6><Link to="/policy"><small>CAREER </small></Link></h6>
              <h6><Link to="/policy"><small> STORE LOCATOR </small></Link></h6>

            </div>
          </div>
          <p className="text-center mt-5 mb-0">
          All Rights Reserved &copy; Muhammad Taha <br />
          Special Thanks TECHINFOYT
        </p>
        </div>

       </div>
       
       
      </div>
    </>
  );
};

export default Footer;
