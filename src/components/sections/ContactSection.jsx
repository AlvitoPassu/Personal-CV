import PropTypes from "prop-types";
import SectionHeading from "../shared/SectionHeading";

const FIELD_LABELS = {
  birthday: "Birthday",
  fullName: "Full Name",
  phone: "Phone",
  email: "Email",
  address: "Address"
};

const ContactRow = ({ label, value }) => (
  <div className="flex gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-4">
    <span className="min-w-[110px] text-sm font-semibold uppercase tracking-wide text-slate-400">
      {label}
    </span>
    <span className="text-sm text-slate-200">{value}</span>
  </div>
);

const ContactSection = ({ contact = {} }) => {
  const entries = Object.entries(contact).filter(([, value]) => Boolean(value));

  if (!entries.length) {
    return null;
  }

  return (
    <section id="contact" className="space-y-8">
      <SectionHeading title="Contact Info" subtitle="Let's Collaborate" />
      <div className="grid gap-4 md:grid-cols-2">
        {entries.map(([key, value]) => (
          <ContactRow key={key} label={FIELD_LABELS[key] ?? key} value={value} />
        ))}
      </div>
    </section>
  );
};

ContactRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired
};

ContactSection.propTypes = {
  contact: PropTypes.objectOf(PropTypes.string)
};

export default ContactSection;

