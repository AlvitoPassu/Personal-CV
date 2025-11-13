import PropTypes from "prop-types";

const PageLayout = ({ children }) => {
  return (
    <div className="bg-slate-950">
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-12 px-6 pb-12 pt-24 sm:px-8 lg:px-12">
        <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-brand/20 via-transparent to-transparent blur-2xl" />
        {children}
      </div>
    </div>
  );
};

PageLayout.propTypes = {
  children: PropTypes.node
};

export default PageLayout;

