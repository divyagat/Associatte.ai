import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

/* ----------------------------- Accordion ----------------------------- */

interface SectionProps {
  title: string;
  content: React.ReactNode;
}

const AccordionSection: React.FC<SectionProps> = ({ title, content }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-[#e4c1ce] rounded-2xl sm:rounded-3xl shadow-md mb-4 sm:mb-6 transition-all duration-300 hover:shadow-xl">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-6 text-left"
      >
        <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-[#4b0f2b]">
          {title}
        </h2>

        {open ? (
          <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6 text-[#7a1f44]" />
        ) : (
          <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-[#7a1f44]" />
        )}
      </button>

      {open && (
        <div className="px-5 pb-5 sm:px-8 sm:pb-6 text-sm sm:text-base text-[#5f1a35] leading-relaxed">
          {content}
        </div>
      )}
    </div>
  );
};

/* ----------------------------- Page ----------------------------- */

export default function PrivacyPolicy(): JSX.Element {
  return (
    <div className="min-h-screen bg-[#f7e9ee] text-[#4b0f2b]">

      {/* ======================= HERO (Smaller Height) ======================= */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#4b0f2b] via-[#6d1b3a] to-[#8f2d56] text-white text-center px-4 sm:px-8 lg:px-20 py-14 sm:py-16 lg:py-20">
        <div className="absolute -top-14 -left-14 w-48 h-48 sm:w-56 sm:h-56 bg-[#8f2d56]/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute -bottom-14 -right-14 w-48 h-48 sm:w-56 sm:h-56 bg-[#6d1b3a]/30 rounded-full blur-3xl animate-blob animation-delay-2000" />

        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold drop-shadow-lg leading-tight">
          Privacy{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#f3b6c9] to-[#ffe1ea]">
            Policy
          </span>
        </h1>

        <p className="mt-2 sm:mt-3 max-w-lg sm:max-w-xl md:max-w-2xl mx-auto text-xs sm:text-sm md:text-base opacity-95 animate-fadeIn">
          Your privacy matters. This Privacy Policy explains how Associate.ai
          collects, uses, and protects your personal information.
        </p>
      </section>

      {/* ======================= CONTENT ======================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-20 py-12 sm:py-16 lg:py-20">

        <AccordionSection
          title="1. Information We Collect"
          content={
            <ul className="list-disc list-inside space-y-1">
              <li>Name, email, phone number</li>
              <li>Billing and payment information</li>
              <li>Usage data and analytics</li>
              <li>Forms, chat, and support requests</li>
            </ul>
          }
        />

        <AccordionSection
          title="2. How We Use Your Information"
          content={
            <ul className="list-disc list-inside space-y-1">
              <li>Customer support and communication</li>
              <li>Service delivery and updates</li>
              <li>Product improvements</li>
              <li>Legal compliance</li>
            </ul>
          }
        />

        <AccordionSection
          title="3. Cookies & Tracking"
          content={
            <p>
              Cookies help analyze usage and improve experience.
            </p>
          }
        />

        <AccordionSection
          title="4. Data Retention"
          content={
            <p>
              Data is retained only as long as necessary and securely deleted.
            </p>
          }
        />

        <AccordionSection
          title="5. Third-Party Services"
          content={
            <p>
              Trusted partners assist under strict data protection agreements.
            </p>
          }
        />

        <AccordionSection
          title="6. Data Security"
          content={
            <p>
              Encryption and access controls protect your data.
            </p>
          }
        />

        <AccordionSection
          title="7. Children's Privacy"
          content={
            <p>
              Services are not intended for children under 13.
            </p>
          }
        />

        <AccordionSection
          title="8. Your Rights"
          content={
            <>
              <p>You may access or delete your data.</p>
              <p className="mt-1 font-medium text-[#6d1b3a]">
                contact@associate.ai
              </p>
            </>
          }
        />

        <AccordionSection
          title="9. Policy Updates"
          content={
            <p>
              This policy may change from time to time.
            </p>
          }
        />

        <AccordionSection
          title="10. Contact Information"
          content={
            <ul className="list-disc list-inside space-y-1">
              <li>Email: contact@associate.ai</li>
              <li>Phone: 888810818</li>
              <li>Pune, Maharashtra, India</li>
            </ul>
          }
        />

      </section>

      {/* ======================= ANIMATIONS ======================= */}
      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(18px, -24px) scale(1.04);
          }
          66% {
            transform: translate(-12px, 12px) scale(0.96);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-blob {
          animation: blob 14s infinite;
        }

        .animate-fadeIn {
          animation: fadeIn 0.7s ease forwards;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}
