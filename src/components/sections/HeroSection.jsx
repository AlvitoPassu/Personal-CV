import PropTypes from "prop-types";
import SocialLinks from "../shared/SocialLinks";

const HeroSection = ({ profile, socials }) => {
  if (!profile) {
    return null;
  }

  return (
    <section
      id="hero"
      className="grid gap-10 rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl md:grid-cols-[1.1fr,0.9fr] md:gap-14 md:p-12"
    >
      <div className="space-y-6">
        <p className="text-sm uppercase tracking-[0.4em] text-brand-light">
          {profile.location}
        </p>
        <div>
          <h1 className="font-heading text-4xl font-semibold text-white md:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-2 text-lg text-slate-300">{profile.tagline}</p>
        </div>
        <p className="text-base leading-relaxed text-slate-300">
          {profile.summary}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          {profile.cta?.url && (
            <a
              href={profile.cta.url}
              className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-light"
            >
              {profile.cta.label}
            </a>
          )}
          <span className="text-sm text-slate-400">
            {profile.availability}
          </span>
        </div>
        <SocialLinks items={socials} />
      </div>

      <div className="relative hidden md:block">
        <div className="absolute inset-0 -right-6 top-6 rounded-3xl bg-brand/40 blur-3xl" />
        <img
          src={profile.avatarUrl}
          alt={profile.name}
          className="relative z-10 h-full w-full rounded-3xl object-cover shadow-2xl shadow-brand/40"
        />
      </div>
    </section>
  );
};

HeroSection.propTypes = {
  profile: PropTypes.shape({
    name: PropTypes.string,
    brand: PropTypes.string,
    tagline: PropTypes.string,
    summary: PropTypes.string,
    location: PropTypes.string,
    availability: PropTypes.string,
    avatarUrl: PropTypes.string,
    cta: PropTypes.shape({
      label: PropTypes.string,
      url: PropTypes.string
    })
  }),
  socials: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      label: PropTypes.string,
      short: PropTypes.string,
      variant: PropTypes.string,
      url: PropTypes.string
    })
  )
};

export default HeroSection;

