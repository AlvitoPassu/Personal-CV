import { useState } from "react";
import PropTypes from "prop-types";
import NavItem from "./NavItem";

const Navbar = ({ links = [], brand = "My CV" }) => {
  const [isOpen, setOpen] = useState(false);

  const handleNavigate = () => {
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
        <span className="text-lg font-semibold text-white">{brand}</span>

        <nav className="hidden gap-8 md:flex">
          {links.map((link) => (
            <NavItem key={link.href} {...link} />
          ))}
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-700 text-slate-200 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="sr-only">Toggle navigation</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3.75 7.5h16.5M3.75 12h16.5M12 16.5h8.25"
              />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-slate-800 bg-slate-900/95 px-6 py-4 sm:px-8 lg:px-12 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <NavItem key={link.href} {...link} onNavigate={handleNavigate} />
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

Navbar.propTypes = {
  links: PropTypes.arrayOf(
    PropTypes.shape({
      href: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired
    })
  ),
  brand: PropTypes.string
};

export default Navbar;

