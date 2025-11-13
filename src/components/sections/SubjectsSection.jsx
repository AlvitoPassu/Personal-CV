import PropTypes from "prop-types";
import SectionHeading from "../shared/SectionHeading";

const SubjectCard = ({ title, subtitle, period, description }) => (
  <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-sm shadow-black/30 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-brand/20">
    <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <p className="text-sm text-slate-400">{subtitle}</p>
      </div>
      <time className="text-sm font-medium text-brand-light">{period}</time>
    </header>
    <p className="mt-4 text-sm leading-relaxed text-slate-300">{description}</p>
  </article>
);

const SubjectsSection = ({ subjects = [] }) => {
  if (!subjects.length) {
    return null;
  }

  return (
    <section id="subjects" className="space-y-8">
      <SectionHeading
        title="Favourite Subjects"
        subtitle="Continuous Learning"
      />
      <div className="grid gap-6 md:grid-cols-2">
        {subjects.map((subject) => (
          <SubjectCard key={subject.id} {...subject} />
        ))}
      </div>
    </section>
  );
};

SubjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  period: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired
};

SubjectsSection.propTypes = {
  subjects: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      title: PropTypes.string.isRequired,
      subtitle: PropTypes.string.isRequired,
      period: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired
    })
  )
};

export default SubjectsSection;

