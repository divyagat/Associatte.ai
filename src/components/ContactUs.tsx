import React, { useState, FormEvent } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactUs(): JSX.Element {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      await fetch("https://your-backend.com/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      setName("");
      setEmail("");
      setMessage("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch {
      alert("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7e9ee] text-[#4b0f2b]">

      {/* ======================= HERO (Short Height) ======================= */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#4b0f2b] via-[#6d1b3a] to-[#8f2d56] text-white text-center px-4 sm:px-8 lg:px-20 py-14 sm:py-16 lg:py-20">
        <div className="absolute -top-14 -left-14 w-48 h-48 bg-[#8f2d56]/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute -bottom-14 -right-14 w-48 h-48 bg-[#6d1b3a]/30 rounded-full blur-3xl animate-blob animation-delay-2000" />

        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight drop-shadow-lg">
          Contact{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#f3b6c9] to-[#ffe1ea]">
            Associate.ai
          </span>
        </h1>

        <p className="mt-2 max-w-xl mx-auto text-xs sm:text-sm md:text-base opacity-95 animate-fadeIn">
          Reach out to us with questions, feedback, or partnership inquiries.
        </p>
      </section>

      {/* ======================= MAIN CONTENT ======================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* ------------------- FORM ------------------- */}
        <div className="bg-white/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl shadow-xl">
          <h2 className="text-xl sm:text-2xl font-bold mb-6 text-[#4b0f2b]">
            Send Us a Message
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#e4c1ce] focus:ring-2 focus:ring-[#6d1b3a] outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#e4c1ce] focus:ring-2 focus:ring-[#6d1b3a] outline-none"
            />

            <textarea
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#e4c1ce] focus:ring-2 focus:ring-[#6d1b3a] outline-none resize-none h-32"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto bg-gradient-to-r from-[#6d1b3a] to-[#8f2d56] text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition disabled:opacity-60"
            >
              {loading ? "Sending..." : "Submit"}
            </button>
          </form>

          {success && (
            <p className="mt-4 text-green-600 font-medium">
              ✅ Message sent successfully!
            </p>
          )}
        </div>

        {/* ------------------- INFO ------------------- */}
        <div className="bg-white/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl shadow-xl space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#4b0f2b]">
            Contact Information
          </h2>

          <br />

          <span>Associated By</span><h6 className="b-5 font-bold">Associatte PropTech LLP</h6>


          <div className="flex gap-4">
            <MapPin className="text-[#6d1b3a]" />
            <p className="text-sm sm:text-base text-[#5f1a35]">
              303, Naren Pearl, Magarpatta Rd,  <br/>
               above Axis Bank, Hadapsar, Pune, <br/>
                Maharashtra 411036
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Phone className="text-[#6d1b3a]" />
            <span className="text-sm sm:text-base">+91 8881188181</span>
          </div>

          <div className="flex items-center gap-4">
            <Mail className="text-[#6d1b3a]" />
            <span className="text-sm sm:text-base">contact@associatte.ai</span>
          </div>

          <div>
            <h4 className="font-semibold mb-1">Working Hours</h4>
            <p className="text-sm sm:text-base">Mon–Sat: 10:00 AM – 7:00 PM</p>
            {/* <p className="text-sm sm:text-base">Sat: 10:00 AM – 2:00 PM</p> */}
          </div>
        </div>
      </section>

      {/* ======================= MAP ======================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 pb-16">
        <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center">
          Our Location
        </h2>
        <div className="w-full h-72 sm:h-80 rounded-3xl overflow-hidden shadow-2xl">
          <iframe
            title="Associate.ai Office"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.1337675192285!2d73.92976527496307!3d18.52285628257114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1929df82323%3A0x872711d6149ad00b!2sAssociatte%20PropTech%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1765648861120!5m2!1sen!2sin"
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      </section>

      {/* ======================= ANIMATIONS ======================= */}
      <style jsx>{`
        @keyframes blob {
          0%,100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(18px,-22px) scale(1.04); }
          66% { transform: translate(-12px,12px) scale(0.96); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-blob { animation: blob 14s infinite; }
        .animate-fadeIn { animation: fadeIn 0.8s ease forwards; }
        .animation-delay-2000 { animation-delay: 2s; }
      `}</style>
    </div>
  );
}
