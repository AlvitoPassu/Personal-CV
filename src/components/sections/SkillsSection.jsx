import PropTypes from "prop-types";
import SectionHeading from "../shared/SectionHeading";

const SkillBar = ({ name, level }) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between text-sm font-medium text-slate-200">
      <span>{name}</span>
      <span>{level}%</span>
    </div>
    <div className="h-2 w-full rounded-full bg-slate-800">
      <div
        className="h-full rounded-full bg-brand-light transition-all duration-700"
        style={{ width: `${level}%` }}
      />
    </div>
  </div>
);

const SkillsSection = ({ skills = [] }) => {
  if (!skills.length) {
    return null;
  }

  return (
    <section id="skills" className="space-y-8">
      <SectionHeading
        title="Skills"
        subtitle="Core Expertise"
      />
      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((skill) => (
          <SkillBar key={skill.id ?? skill.name} {...skill} />
        ))}
      </div>
    </section>
  );
};

SkillBar.propTypes = {
  name: PropTypes.string.isRequired,
  level: PropTypes.number.isRequired
};

SkillsSection.propTypes = {
  skills: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      name: PropTypes.string.isRequired,
      level: PropTypes.number.isRequired
    })
  )
};

export default SkillsSection;

