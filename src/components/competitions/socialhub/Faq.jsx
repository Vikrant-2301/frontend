"use client";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const emailAddress = "contact.discoverarch@gmail.com";

const FAQ = () => {
  const handleEmailClick = () => {
    window.location.href = `mailto:${emailAddress}`;
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 sm:p-10 lg:p-12 ">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-8">
        Frequently Asked Questions
      </h2>

      {/* GRID LAYOUT FOR THREE-COLUMN DESIGN ON LARGE SCREENS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* COLUMN 1 */}
        <div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-lg sm:text-base">
                Who can participate in the competition?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-base sm:text-base">
                Undergraduate Architecture students from any year can
                participate.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-lg sm:text-base">
                How will a team get its Unique Identification Code?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-base sm:text-base">
                The Unique Identification Code will be mailed to your registered
                email address along with the confirmation mail.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-lg sm:text-base">
                Can team members be from different universities?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-base sm:text-base">
                Yes, you can form a team with students from different college or
                universities.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* COLUMN 2 */}
        <div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-lg sm:text-base">
                Can I change team members after I register?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-base sm:text-base">
                Teams can add new members as long as the total does not exceed
                4. To request changes, send an email to:
                <br />
                <span
                  onClick={handleEmailClick}
                  className="text-blue-600 cursor-pointer hover:underline font-medium"
                >
                  {emailAddress}
                </span>
                <br />
                Include your team's unique code and details of the new member.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="text-lg sm:text-base">
                What should be the submission file size?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-base sm:text-base">
                The file size should not exceed 50MB.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger className="text-lg sm:text-base">
                Where can I submit my project?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-base sm:text-base">
                You can submit your project through the official DiscoverArch
                website.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* COLUMN 3 */}
        <div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-7">
              <AccordionTrigger className="text-lg sm:text-base">
                What types of community buildings can I design?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-base sm:text-base">
                You can design cultural centers, libraries, museums, convention
                halls, community hubs, public plazas, or any space fostering
                social interaction.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8">
              <AccordionTrigger className="text-lg sm:text-base">
                How can I confirm if my project is eligible?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-base sm:text-base">
                If your design focuses on community interaction, cultural
                engagement, or public use, it is likely eligible. If unsure,
                reach out on our social platforms.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-9">
              <AccordionTrigger className="text-lg sm:text-base">
                What is the maximum team size?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-base sm:text-base">
                Each team can have a maximum of four members. Solo participation
                is also allowed.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
