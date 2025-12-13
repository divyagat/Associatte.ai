import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          className="scroll-top-btn"
          aria-label="Scroll to top"
        >
          <ArrowUp size={22} />
        </button>
      )}

      {/* INLINE CSS */}
      <style>{`
        .scroll-top-btn {
          position: fixed;
          bottom: 24px;
          right: 24px;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, #5b1b5d, #9a0f5b);
          color: white;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 9999;
          box-shadow: 0 12px 30px rgba(91, 27, 93, 0.4);
          animation: pulse 2.5s infinite;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .scroll-top-btn:hover {
          transform: scale(1.15);
          box-shadow: 0 18px 40px rgba(91, 27, 93, 0.6);
        }

        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(155, 15, 91, 0.6);
          }
          70% {
            box-shadow: 0 0 0 18px rgba(155, 15, 91, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(155, 15, 91, 0);
          }
        }

        @media (max-width: 640px) {
          .scroll-top-btn {
            width: 42px;
            height: 42px;
            bottom: 18px;
            right: 18px;
          }
        }
      `}</style>
    </>
  );
}
