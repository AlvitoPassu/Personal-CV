import PropTypes from "prop-types";
import SocialLinks from "../shared/SocialLinks";

const PageFooter = ({ socials = [], name }) => {
  return (
    <footer className="mt-auto rounded-3xl border border-slate-800 bg-slate-950/80 p-8 text-center text-sm text-slate-400">
      <p className="mb-4 font-medium text-slate-200">
        © {new Date().getFullYear()} {name ?? "Personal CV"}.
      </p>
      <SocialLinks items={socials} />
    </footer>
  );
};

PageFooter.propTypes = {
  socials: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      label: PropTypes.string,
      short: PropTypes.string,
      variant: PropTypes.string,
      url: PropTypes.string
    })
  ),
  name: PropTypes.string
};

export default PageFooter;

