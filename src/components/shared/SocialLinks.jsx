import PropTypes from "prop-types";

const colors = {
  facebook: "bg-blue-600/20 text-blue-300 hover:bg-blue-600/30",
  instagram: "bg-pink-600/20 text-pink-300 hover:bg-pink-600/30",
  twitter: "bg-sky-500/20 text-sky-300 hover:bg-sky-500/30",
  linkedin: "bg-blue-500/20 text-blue-200 hover:bg-blue-500/30",
  github: "bg-slate-700/40 text-slate-200 hover:bg-slate-600/40"
};

const SocialLinks = ({ items = [] }) => {
  if (!items.length) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((social) => {
        const tone =
          colors[social.variant] ?? "bg-slate-800/50 text-slate-200 hover:bg-slate-700/50";

        return (
          <a
            key={social.id ?? social.url}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${tone}`}
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/60 text-xs font-semibold uppercase text-white">
              {social.short ?? social.label?.charAt(0)}
            </span>
            <span>{social.label}</span>
          </a>
        );
      })}
    </div>
  );
};

SocialLinks.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      label: PropTypes.string.isRequired,
      short: PropTypes.string,
      variant: PropTypes.string,
      url: PropTypes.string.isRequired
    })
  )
};

export default SocialLinks;

