import React from "react";

export default function Page() {
  const emailAddress = "contact.discoverarch@gmail.com";
  const linkStyle = {
    color: "blue",
    textDecoration: "none",
  };

  return (
    <div className="px-4 py-2 mt-24 md:my-20">
      <img
        className="rounded-b-[3.4rem] opacity absolute w-full h-full object-cover top-0 left-0"
        src="/assets/ui/squares.svg" // Updated image path as per your reference
        style={{ zIndex: -50 }}
        alt="bg-image"
      />
      <div>
        <h1 className="mb-4 text-3xl font-extrabold leading-none tracking-tight text-gray-900 sm:px-16 xl:px-48 sm:text-4xl md:text-5xl lg:text-4xl xl:text-3xl">
          Refund Policy
        </h1>
        <h3 className="mb-8 text-xl font-normal text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          Please review our Terms of Service outlined below to understand the
          rules and regulations governing the use of our website and services.
        </h3>
        <h5 className="mb-4 text-xl font-bold text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          Refund Policy: No Returns/Refunds
        </h5>
        <p className="mb-8 text-xl font-normal text-gray-500 lg:text-lg xl:text-base sm:px-16 xl:px-48 ">
          The Administrator has a strict no returns/refunds policy. Once a user
          has made a payment for a competition registration fee or any other
          paid services, the payment is non-refundable. The Administrator is not
          liable for any dissatisfaction or issues arising from the use of the
          Portal.
          <br />
          <br />
        </p>
        <h5 className="mb-4 text-xl font-bold text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          Date of wording: October 5, 2023
        </h5>
        <h5 className="mb-4 text-xl font-bold text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          Date of publication: October 5, 2023
        </h5>
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
      </div>
    </div>
  );
}
