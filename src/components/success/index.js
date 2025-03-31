"use client";
import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

const RegistrationSuccess = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RegistrationSuccessContent />
    </Suspense>
  );
};

const RegistrationSuccessContent = () => {
  const searchParams = useSearchParams();
  const paymentId = searchParams.get("paymentid");

  const formatTeamId = (id) => {
    if (!id) return "";
    const cleanedId = id.replace(/^pay_/, ""); // Remove "pay_" prefix
    return `archi_${cleanedId}`;
  };

  const teamId = formatTeamId(paymentId);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-6">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md text-center">
        <div className="flex justify-center">
          <CheckCircleIcon className="w-16 h-16 text-green-500 animate-bounce" />
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mt-4">Registration Successful!</h1>
        <p className="text-gray-600 mt-2">Thank you for registering with us.</p>

        {teamId && (
          <div className="bg-gray-100 rounded-md p-2 mt-4 text-gray-700 text-sm">
            <span className="font-semibold">Team Unique Identification Number: </span> {teamId}
          </div>
        )}

        <p className="text-gray-600 mt-4 text-sm">
          Please check your email for the confirmation mail and your team unique identification number.
          If you do not see it, check your spam folder.
          <br />
          In case you have not received the mail, reach out to us at
          <a href="mailto:contact.discoverarch@gmail.com" className="text-blue-600 font-semibold hover:underline">
            {" "}contact.discoverarch@gmail.com
          </a>.
        </p>

        <Link href="/">
          <button className="mt-6 px-6 py-2 bg-blue-900 text-white rounded-lg shadow-md hover:bg-black transition">
            Go to Homepage
          </button>
        </Link>
      </div>
    </div>
  );
};

export default RegistrationSuccess;
