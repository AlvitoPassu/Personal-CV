import PropTypes from "prop-types";

const NavItem = ({ href, label, onNavigate }) => {
  return (
    <a
      href={`#${href}`}
      onClick={onNavigate}
      className="text-sm font-medium text-slate-300 transition hover:text-white"
    >
      {label}
    </a>
  );
};

NavItem.propTypes = {
  href: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  onNavigate: PropTypes.func
};

export default NavItem;

