import PropTypes from "prop-types";

const ErrorState = ({ message }) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="space-y-4 rounded-2xl border border-red-900/60 bg-red-900/10 p-10 text-center">
        <h2 className="text-xl font-semibold text-red-300">Terjadi Kesalahan</h2>
        <p className="text-sm text-red-200">{message}</p>
        <p className="text-xs text-slate-400">
          Pastikan JSON Server sudah dijalankan di port 3000.
        </p>
      </div>
    </div>
  );
};

ErrorState.propTypes = {
  message: PropTypes.string
};

export default ErrorState;

