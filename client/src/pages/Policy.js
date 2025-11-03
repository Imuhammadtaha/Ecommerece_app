import React from "react";
import Layout from "../components/Layout/Layout";

const Policy = () => {
  return (
    <>
      <Layout title='Privacy Policy of MERN Ecommerece' keywords='Privacy page, Customer Support, Mern stack,Node js, MongoDB, React JS' description='Privacy page of MERN Ecommerece shop'>
        <div className="container">
          <h1
            className="text-center about-text"
            style={{ overflowY: "hidden" }}
          >
            Privacy Policy
          </h1>
          <p className="text-center about-desc-text">
            We value the privacy and security of the information that you share
            with us. This Privacy Policy describes how we collect, use, share,
            protect and process your information. Any information that you
            provide to us is used strictly to process and fulfill your purchase
            and/or for internal analytical purposes, as described in this
            Privacy Policy. We only share information for the purposes set out
            in this Privacy Policy, and we will not sell or redistribute any of
            your information to any third party. We use commercially reasonable
            efforts to protect your information from unauthorized disclosure. We
            may use the information from your order to process your purchase,
            provide a refund, provide customer service, improve or customize our
            products and services or fulfill applicable financial, tax, legal or
            compliance requirements. If you have any questions or concerns
            related to this Privacy Policy. Incase for any query please feel
            free to contact us at au.eshop@junaidjamshed.com
          </p>
        </div>
      </Layout>
    </>
  );
};

export default Policy;
