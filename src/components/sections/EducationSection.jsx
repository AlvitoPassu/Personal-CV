import PropTypes from "prop-types";
import SectionHeading from "../shared/SectionHeading";

const EducationItem = ({ school, program, period, description }) => (
  <li className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-sm shadow-black/30">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="text-lg font-semibold text-white">{school}</h3>
        <p className="text-sm text-slate-400">{program}</p>
      </div>
      <time className="text-sm font-medium text-brand-light">{period}</time>
    </div>
    <p className="mt-4 text-sm leading-relaxed text-slate-300">{description}</p>
  </li>
);

const EducationSection = ({ education = [] }) => {
  if (!education.length) {
    return null;
  }

  return (
    <section id="education" className="space-y-8">
      <SectionHeading
        title="Education"
        subtitle="Academic Journey"
      />
      <ul className="space-y-4">
        {education.map((item) => (
          <EducationItem key={item.id} {...item} />
        ))}
      </ul>
    </section>
  );
};

EducationItem.propTypes = {
  school: PropTypes.string.isRequired,
  program: PropTypes.string.isRequired,
  period: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired
};

EducationSection.propTypes = {
  education: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      school: PropTypes.string.isRequired,
      program: PropTypes.string.isRequired,
      period: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired
    })
  )
};

export default EducationSection;

