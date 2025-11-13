import PropTypes from "prop-types";
import SectionHeading from "../shared/SectionHeading";

const HobbiesSection = ({ hobbies = [] }) => {
  const list = hobbies.map((item) => item.description).filter(Boolean);

  if (!list.length) {
    return null;
  }

  return (
    <section id="hobbies" className="space-y-8">
      <SectionHeading title="Hobbies" subtitle="Beyond The Screen" />
      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 text-center shadow-inner shadow-black/30">
        <p className="text-base leading-relaxed text-slate-300">
          {list.join(" • ")}
        </p>
      </div>
    </section>
  );
};

HobbiesSection.propTypes = {
  hobbies: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      description: PropTypes.string
    })
  )
};

export default HobbiesSection;

