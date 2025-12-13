import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
    setServicesOpen(false);
    setMoreOpen(false);
  };

  const handleLogoClick = () => {
    window.location.reload();
  };

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">

        {/* Top Bar */}
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={handleLogoClick}
          >
            <a href="/">
              <img
                src="/WhatsApp_Image_2025-12-06_at_6.35.35_PM-removebg-preview.png"
                alt="Logo"
                className="h-16 md:h-20 w-auto object-contain"
              />
            </a>

          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#Home" className="nav-link">Home</a>
            <a href="#NumbersSection" className="nav-link">Features</a>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="nav-link flex items-center gap-1">
                Services <ChevronDown size={16} />
              </button>

              {servicesOpen && (
                <div className="dropdown">
                  <a href="#Service1" className="dropdown-item">AI Calling</a>
                  <a href="#Service2" className="dropdown-item">CRM Integration</a>
                  <a href="#Service3" className="dropdown-item">Analytics</a>
                </div>
              )}
            </div>

            {/* <a href="#Languages" className="nav-link">Languages</a> */}
            <a href="#OurSpecialty" className="nav-link">Our Speciality</a>

            {/* More Dropdown (NEW) */}
            <div
              className="relative"
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button className="nav-link flex items-center gap-1">
                More <ChevronDown size={16} />
              </button>

              {moreOpen && (
                <div className="dropdown right-0">
                  <a href="#About" className="dropdown-item">About Us</a>
                  <a href="#Pricing" className="dropdown-item">Pricing</a>
                  <a href="#Contact" className="dropdown-item">Contact</a>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-[#5b1b5d]"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden bg-[#fff5f7] border-t border-purple-200">
            <nav className="flex flex-col gap-5 py-6 text-center text-lg">

              <a onClick={handleClose} href="#Home" className="mobile-link">Home</a>
              <a onClick={handleClose} href="#NumbersSection" className="mobile-link">Features</a>

              {/* Services Mobile */}
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="mobile-link flex justify-center gap-2"
              >
                Services <ChevronDown size={18} />
              </button>

              {servicesOpen && (
                <div className="flex flex-col gap-3 text-base">
                  <a onClick={handleClose} href="#Service1">AI Calling</a>
                  <a onClick={handleClose} href="#Service2">CRM Integration</a>
                  <a onClick={handleClose} href="#Service3">Analytics</a>
                </div>
              )}

              <a onClick={handleClose} href="#Languages" className="mobile-link">Languages</a>
              <a onClick={handleClose} href="#OurSpecialty" className="mobile-link">Our Speciality</a>

              {/* More Mobile */}
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className="mobile-link flex justify-center gap-2"
              >
                More <ChevronDown size={18} />
              </button>

              {moreOpen && (
                <div className="flex flex-col gap-3 text-base">
                  <a onClick={handleClose} href="#About">About Us</a>
                  <a onClick={handleClose} href="#Pricing">Pricing</a>
                  <a onClick={handleClose} href="#Contact">Contact Us</a>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>

      {/* Tailwind helpers */}
      <style jsx>{`
        .nav-link {
          color: #5b1b5d;
          font-weight: 500;
        }
        .nav-link:hover {
          opacity: 0.7;
        }
        .dropdown {
          position: absolute;
          top: 2.5rem;
          left: 0;
          background: white;
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
          border-radius: 0.75rem;
          width: 12rem;
          padding: 0.75rem 0;
        }
        .dropdown-item {
          display: block;
          padding: 0.5rem 1rem;
          font-size: 0.875rem;
        }
        .dropdown-item:hover {
          background: #f3f4f6;
        }
        .mobile-link {
          font-weight: 500;
          color: #5b1b5d;
        }
      `}</style>
    </header>
  );
}
