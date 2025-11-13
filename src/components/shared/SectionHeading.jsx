import PropTypes from "prop-types";

const SectionHeading = ({ title, subtitle }) => {
  return (
    <div className="space-y-2 text-center md:text-left">
      <h2 className="font-heading text-3xl font-semibold text-white">{title}</h2>
      {subtitle && <p className="text-sm uppercase tracking-[0.3em] text-brand-light">{subtitle}</p>}
    </div>
  );
};

SectionHeading.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string
};

export default SectionHeading;

