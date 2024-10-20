import React from "react";
import Link from "next/link";

export default function PrivacyPolicy() {
  const emailAddress = "contact.discoverarch@gmail.com";
  const linkStyle = {
    color: "blue",
    textDecoration: "none",
  };

  return (
    <div className="px-4 py-2 mt-24 md:my-20">
      <img
        className="rounded-b-[3.4rem] opacity absolute w-full h-full object-cover top-0 left-0"
        src="/assets/ui/squares.svg"
        style={{ zIndex: -50 }}
        alt="bg-image"
      />

      <div>
        <h1 className="mb-4 text-3xl font-extrabold leading-none tracking-tight text-gray-900 sm:px-16 xl:px-48 sm:text-4xl md:text-5xl lg:text-4xl xl:text-3xl">
          Privacy Policy
        </h1>
        <h3 className="mb-8 text-xl font-normal text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          Your privacy is very important to DiscoverArch. For this reason,
          DiscoverArch collects and manages your personal data with the utmost
          attention, adopting specific security measures. Below, you will find
          the main information on how DiscoverArch processes your personal data
          collected through our platform DiscoverArch.org. We invite you to read
          the following Privacy Policy, as well as our Cookie Policy and the
          General Conditions of Use of the Website.
        </h3>
        <h5 className="mb-4 text-xl font-bold text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          1. Who is the owner of the processing of your personal data?
        </h5>
        <p className="mb-8 text-xl font-normal text-gray-500 lg:text-lg xl:text-base sm:px-16 xl:px-48 ">
          In accordance with current Indian data protection legislation and the
          provisions of the Personal Data Protection Bill, 2019 (PDP Bill)
          regarding the protection of individuals in terms of processing their
          personal data, we inform you that the Controller of the processing of
          your personal data in India is DiscoverArch. Email:{" "}
          <Link href={`mailto:${emailAddress}`} style={linkStyle}>
            {emailAddress}
          </Link>
        </p>
        <h5 className="mb-4 text-xl font-bold text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          2. Which personal data does DiscoverArch process and for which
          purposes?
        </h5>
        <h6 className="mb-4 text-xl font-normal text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          Data provided voluntarily.
        </h6>
        <p className="mb-8 text-xl font-normal text-gray-500 lg:text-lg xl:text-base sm:px-16 xl:px-48 ">
          No personal data is required for simple browsing on the Website.
          DiscoverArch processes the personal data you provide to create the
          account you will use to access the reserved area of the Website and to
          register and participate (by electronically filling in the appropriate
          form of registration) in the competitions promoted through our
          website, also with a Team. The personal data collected for
          registration on the Website includes: name of the participant or Team
          Name and e-mail address of a contact person. Data collected by filling
          in the form for competition participation includes: Full name, Mobile
          number, e-mail address, Date of birth, the role, and the University of
          origin of the participant or the individual team members. Billing
          information will be requested from the Team Leader.
        </p>
        <h6 className="mb-4 text-xl font-normal text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          DiscoverArch also processes the following personal data:
        </h6>
        <ul className="mb-8 text-xl font-normal text-gray-500 lg:text-lg xl:text-base sm:px-16 xl:px-48">
          <li>
            • Contact or personal data provided when you contact us for
            information or assistance.
          </li>
          <li>• Your e-mail address when you sign up for our newsletter.</li>
          <li>
            • Identity documents requested from the winning participants to
            verify their identity before awarding prizes.
          </li>
        </ul>
        <h6 className="mb-4 text-xl font-normal text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          The personal data provided will be used exclusively for the following
          purposes:
        </h6>
        <ul className="mb-8 text-xl font-normal text-gray-500 lg:text-lg xl:text-base sm:px-16 xl:px-48">
          <li>• Replying to your requests.</li>
          <li>• Managing contacts and sending communications.</li>
          <li>• Managing registration and authentication on the Website.</li>
          <li>• Managing competition entries (registration, payment, etc.).</li>
          <li>
            • Managing competition activities (project submission, documentation
            monitoring, etc.).
          </li>
          <li>• Managing the prize awarding process.</li>
          <li>
            • Managing awards visibility and recognition for winning
            participants.
          </li>
          <li>
            • Informing you of future competitions organized by DiscoverArch.
          </li>
          <li>
            • Publishing competition-winning teams and members in a dedicated
            section of the Website.
          </li>
        </ul>
        <p className="mb-8 text-xl font-normal text-gray-500 lg:text-lg xl:text-base sm:px-16 xl:px-48">
          Only with the prior express consent of the team leader and the
          participants, will personal data be used for sending promotional
          communications regarding DiscoverArch and its partners.
        </p>
        <h5 className="mb-4 text-xl font-bold text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          3. Legal bases for processing, and mandatory or optional data
          provision.
        </h5>
        <p className="mb-8 text-xl font-normal text-gray-500 lg:text-lg xl:text-base sm:px-16 xl:px-48 ">
          DiscoverArch processes your data based on the following conditions:
          <br />
          <br />
          3.1. Processing is necessary for executing a contract in which you are
          involved or for pre-contractual measures.
        </p>
        <ul className="mb-8 text-xl font-normal text-gray-500 lg:text-lg xl:text-base sm:px-16 xl:px-48">
          <li>• Participation in a DiscoverArch competition.</li>
          <li>• Website registration and user services.</li>
          <li>
            • Managing competition-related requests and activities, including
            awarding of prizes.
          </li>
        </ul>
        <h5 className="mb-4 text-xl font-bold text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          4. How do we process your personal data?
        </h5>
        <p className="mb-8 text-xl font-normal text-gray-500 lg:text-lg xl:text-base sm:px-16 xl:px-48 ">
          The processing is carried out using IT and telematic tools designed to
          store, manage, and transmit the data securely and confidentially.
        </p>
        <h5 className="mb-4 text-xl font-bold text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          5. Who will process your personal data?
        </h5>
        <p className="mb-8 text-xl font-normal text-gray-500 lg:text-lg xl:text-base sm:px-16 xl:px-48 ">
          The processing will be carried out by DiscoverArch personnel and
          selected third parties acting as Data Processors. Your data will not
          be transferred abroad.
        </p>
        <h5 className="mb-4 text-xl font-bold text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          6. For how long do we keep your personal data?
        </h5>
        <p className="mb-8 text-xl font-normal text-gray-500 lg:text-lg xl:text-base sm:px-16 xl:px-48 ">
          Personal data will be kept for the time strictly necessary to fulfill
          the intended purposes and will be deleted thereafter unless otherwise
          required by law.
        </p>
        <h5 className="mb-4 text-xl font-bold text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          7. Methods of exercising the rights of the interested party.
        </h5>
        <p className="mb-8 text-xl font-normal text-gray-500 lg:text-lg xl:text-base sm:px-16 xl:px-48 ">
          The interested party has the right to access their data, request its
          correction or deletion, and object to or limit its processing by
          contacting DiscoverArch via email. This Privacy Policy may be modified
          or updated at any time. Any substantial changes will be published on
          the Website and will take effect immediately.
        </p>
        <h5 className="mb-4 text-xl font-bold text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          8. Changes to this privacy policy
        </h5>
        <p className="mb-8 text-xl font-normal text-gray-500 lg:text-lg xl:text-base sm:px-16 xl:px-48 ">
          DiscoverArch can modify or simply update, in whole or in part, this
          Privacy Policy. Any modification or update to the Privacy Policy will
          be available to all users in the Privacy section of the Website as
          soon as the updates are active and will be binding as soon as they are
          published on the Website in this section: the date of the last update
          will also be indicated. We, therefore, invite you to periodically
          check the contents of our Privacy Policy. If you do not intend to
          accept these changes, you can stop using our website at any time.
        </p>
        <h5 className="mb-4 text-xl font-bold text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          Date of wording: October 5, 2023
        </h5>
        <h5 className="mb-4 text-xl font-bold text-black sm:px-16 xl:px-48 lg:text-lg xl:text-base">
          Date of publication: October 5, 2023
        </h5>
      </div>
    </div>
  );
}
