import {
  Sparkles,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#fdebf2] text-[#4b145c]">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-10 items-start">

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4 font-medium">
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Center Logo & Text */}
          <div className="text-center">
            <div className="flex justify-center items-center gap-2 mb-4">
              <div className="relative">
                <div className="w-12 h-12 bg-[#5b1b5d] rounded-md flex items-center justify-center">
                  <span className="text-white font-bold text-xl">A</span>
                </div>
                <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-[#5b1b5d]" />
              </div>
            </div>

            <p className="font-medium mb-3">
              Reaching India & Global Markets | Partnering with $10M+ Revenue Clients
            </p>

            <p className="text-sm max-w-md mx-auto leading-relaxed">
              Your always-on AI sales associate delivering native-language fluency
              in 11+ Indian languages, human-level accuracy, and high-performing
              outreach that books 50–70 qualified appointments every week.
            </p>

            <p className="mt-4 text-sm">
              © 2025 Associate.ai. All rights reserved.
            </p>

            {/* Social Icons */}
            <div className="flex justify-center gap-4 mt-6">
              <div className="w-10 h-10 rounded-full bg-[#3b5998] text-white flex items-center justify-center">
                <FaFacebookF />
              </div>
              <div className="w-10 h-10 rounded-full bg-[#1da1f2] text-white flex items-center justify-center">
                <FaTwitter />
              </div>
              <div className="w-10 h-10 rounded-full bg-[#ff0000] text-white flex items-center justify-center">
                <FaYoutube />
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-2">
                <MapPin size={18} />
                <span>
                  303, Naren Pearl, Magarpatta Rd,<br />
                  above Axis Bank, Hadapsar, Pune,<br />
                  Maharashtra 411036
                </span>
              </li>

              <li className="flex gap-2 items-center">
                <Phone size={18} />
                <span>888810818</span>
              </li>

              <li className="flex gap-2 items-center">
                <Mail size={18} />
                <span>contact@associate.ai</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#f8d7ea] py-4 text-center text-sm text-[#4b145c]">
        Copyright © 2025 | Associate.ai All rights reserved
      </div>
    </footer>
  );
}
