import React from "react";
import Layout from "../components/Layout/Layout";
import {AiOutlineMail,AiOutlinePhone} from 'react-icons/ai'
import {BiSupport} from 'react-icons/bi'
const Contact = () => {
  return (
    <>
      <Layout title='Contact - Ecommerece MERN App' keywords='Contact page, Customer Support, Mern stack,Node js, MongoDB, React JS' description='Contact page of MERN Ecommerece shop'>
        <div className="row contactus">
          <div className="col-md-6">
            <img src="/images/contact.jpg" alt="contactus" style={{width:"100%"}} />
          </div>
          <div className="col-md-6 p-2">
            <h1 className="p-2 text-dark text-center my-2 con-heading">Contact us</h1>
            <p className="text-justify mt-2 queryP">If You have any query or you want info about anything feel free to contact us.</p>
            <p className="mt-3 small">
            <AiOutlineMail/> : help@ecommerece.com
          </p>
          <p className="mt-3 small">
            <AiOutlinePhone/>: +92 321 987654
            
          </p>
          <p className="mt-3 small">
            <BiSupport/>: 1800-0000-0000
            
          </p>
        <div className="container">
       <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217759.99380853778!2d74.3343893!3d31.482940349999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe6ccc7e2462!2sLahore%2C%20Punjab!5e0!3m2!1sen!2s!4v1693928265695!5m2!1sen!2s" width={600} height={250} style={{border: 0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />

        </div>
          
          </div>
          

        </div>
      </Layout>
    </>
  );
};

export default Contact;
