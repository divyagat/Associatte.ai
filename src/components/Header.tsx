import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const handleClose = () => setOpen(false);

  return (
    <header className="bg-[#fff5f7] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">

        {/* Top Bar */}
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 bg-[#5b1b5d] rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-[#5b1b5d]" />
            </div>

            <span className="text-lg font-semibold text-[#5b1b5d] tracking-wide">
              ASSOCIATE AI
            </span>
          </div>

          {/* Desktop Menu (UNCHANGED) */}
          <nav className="hidden md:flex items-center gap-10">
            <a className="text-[#5b1b5d] font-medium hover:opacity-70">Home</a>
            <a className="text-[#5b1b5d] font-medium hover:opacity-70">Features</a>
            <a className="text-[#5b1b5d] font-medium hover:opacity-70">Languages</a>
            <a className="text-[#5b1b5d] font-medium hover:opacity-70">Our Speciality</a>
          </nav>

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-[#5b1b5d]"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden bg-[#fff5f7] border-t border-purple-200">
            <nav className="flex flex-col gap-4 py-6 text-center">
              <a onClick={handleClose} className="text-[#5b1b5d] font-medium">
                Home
              </a>
              <a onClick={handleClose} className="text-[#5b1b5d] font-medium">
                Features
              </a>
              <a onClick={handleClose} className="text-[#5b1b5d] font-medium">
                Languages
              </a>
              <a onClick={handleClose} className="text-[#5b1b5d] font-medium">
                Our Speciality
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
