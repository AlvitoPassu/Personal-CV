import PropTypes from "prop-types";
import SectionHeading from "../shared/SectionHeading";

const scopeColors = {
  "Internal Campus": "bg-brand/10 text-brand-light border border-brand/40",
  External: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/30"
};

const PositionCard = ({ title, organization, scope, period, description }) => {
  const badgeTone =
    scopeColors[scope] ?? "bg-slate-800/70 text-slate-200 border border-slate-700/60";

  return (
    <article className="flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-black/30 backdrop-blur transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/20">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="text-sm text-slate-400">{organization}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${badgeTone}`}>
          {scope}
        </span>
      </div>
      <time className="text-sm font-medium text-brand-light">{period}</time>
      <p className="text-sm leading-relaxed text-slate-300">{description}</p>
    </article>
  );
};

const PositionsSection = ({ positions = [] }) => {
  if (!positions.length) {
    return null;
  }

  return (
    <section id="positions" className="space-y-8">
      <SectionHeading title="Positions & Leadership" subtitle="Campus & Community" />
      <div className="grid gap-6 md:grid-cols-2">
        {positions.map((position) => (
          <PositionCard key={position.id} {...position} />
        ))}
      </div>
    </section>
  );
};

PositionCard.propTypes = {
  title: PropTypes.string.isRequired,
  organization: PropTypes.string.isRequired,
  scope: PropTypes.string.isRequired,
  period: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired
};

PositionsSection.propTypes = {
  positions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
      title: PropTypes.string.isRequired,
      organization: PropTypes.string.isRequired,
      scope: PropTypes.string.isRequired,
      period: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired
    })
  )
};

export default PositionsSection;

