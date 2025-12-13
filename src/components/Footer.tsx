import { useEffect, useRef } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";
import ScrollToTop from "./ScrollToTop";

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);

  /* Reveal on scroll */
  useEffect(() => {
    const els = footerRef.current?.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(e => e.isIntersecting && e.target.classList.add("show")),
      { threshold: 0.15 }
    );
    els?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-gradient-to-tr from-[#fdebf2] to-[#f9d6eb] text-[#4b145c] overflow-hidden"
    >
      {/* Animated background glow */}
      <div className="footer-blob blob-1" />
      <div className="footer-blob blob-2" />

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 items-start">

        {/* Quick Links */}
        <div className="footer-card reveal">
          <h3 className="text-xl font-bold mb-6">Quick Links</h3>
          <ul className="space-y-4 font-medium text-sm sm:text-base">
            <li>
              <a href="/AboutUs" className="footer-link hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="/ContactUs" className="footer-link hover:underline">
                Contact Us
              </a>
            </li>
            <li>
              <a href="/PrivacyPolicy" className="footer-link hover:underline">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>


        {/* Center */}
        <div className="footer-card text-center reveal">
          <img
            src="/WhatsApp_Image_2025-12-06_at_6.35.35_PM-removebg-preview.png"
            alt="Associate.ai Logo"
            className="mx-auto w-20 object-contain mb-4 float"
          />

          <p className="font-semibold mb-3 text-sm sm:text-base">
            Reaching India & Global Markets | $10M+ Revenue Clients
          </p>

          <p className="text-xs sm:text-sm max-w-md mx-auto leading-relaxed mb-4">
            Always-on AI sales associate delivering native-language fluency in
            11+ Indian languages with human-level accuracy.
          </p>

          <div className="flex justify-center gap-4 mt-4">
            <a className="social fb"><FaFacebookF /></a>
            <a className="social tw"><FaTwitter /></a>
            <a className="social yt"><FaYoutube /></a>
          </div>
        </div>

        {/* Contact */}
        <div className="footer-card reveal">
          <h3 className="text-xl font-bold mb-6">Contact & Subscribe</h3>

          <span>Associated By</span><h6 className="b-5 font-bold">Associatte PropTech LLP</h6>

          <ul className="space-y-5 text-sm sm:text-base mb-6">
            <li className="flex gap-3">
              <MapPin className="icon" />
              <span>
                303, Naren Pearl, Magarpatta Rd, <br />
                above Axis Bank, Hadapsar, Pune, <br />
                Maharashtra 411036
              </span>
            </li>

            <li className="flex gap-3 items-center">
              <Phone className="icon" /> <span>+91 8881188181</span>
            </li>

            <li className="flex gap-3 items-center">
              <Mail className="icon" /> <span>contact@associatte.ai</span>
            </li>
          </ul>

          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5b1b5d]"
            />
            <button className="subscribe-btn glow">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom */}
      <div className="bg-[#f8d7ea] py-4 text-center text-sm border-t border-[#030303]">
        © 2025 Associatte.ai. All rights reserved.
      </div>

      {/* INLINE CSS */}
      <style>{`
        /* Reveal */
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease;
        }
        .reveal.show {
          opacity: 1;
          transform: translateY(0);
        }

        /* Cards */
        .footer-card {
          background: rgba(255,255,255,0.35);
          padding: 1.5rem;
          border-radius: 16px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .footer-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 30px 60px rgba(0,0,0,0.25);
        }

        /* Links */
        .footer-link {
          cursor: pointer;
          transition: color 0.25s ease;
        }
        .footer-link:hover {
          color: #5b1b5d;
        }

        /* Icons */
        .icon {
          color: #5b1b5d;
          margin-top: 2px;
        }

        /* Floating */
        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .float {
          animation: float 5s ease-in-out infinite;
        }

        /* Social */
        .social {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          transition: transform 0.3s ease;
        }
        .social:hover { transform: scale(1.15); }
        .fb { background: #3b5998; }
        .tw { background: #1da1f2; }
        .yt { background: #ff0000; }

        /* Button glow */
        .subscribe-btn {
          background: #5b1b5d;
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 8px;
        }

        @keyframes glow {
          0% { box-shadow: 0 0 0 rgba(91,27,93,0.6); }
          50% { box-shadow: 0 0 20px rgba(91,27,93,0.9); }
          100% { box-shadow: 0 0 0 rgba(91,27,93,0.6); }
        }
        .glow {
          animation: glow 2.5s infinite;
        }

        /* Background blobs */
        .footer-blob {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.25;
          animation: blob 14s infinite;
        }
        .blob-1 {
          background: #ec4899;
          top: -120px;
          left: -120px;
        }
        .blob-2 {
          background: #a855f7;
          bottom: -120px;
          right: -120px;
          animation-delay: 5s;
        }

        @keyframes blob {
          0%,100% { transform: translate(0,0); }
          50% { transform: translate(40px,-30px); }
        }
      `}</style>


      <ScrollToTop />



    </footer>
  );
}
