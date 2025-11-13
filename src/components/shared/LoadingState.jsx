const LoadingState = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="space-y-4 text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-brand/20 border-t-brand" />
        <p className="text-sm font-medium text-slate-300">
          Memuat data dari JSON Server...
        </p>
      </div>
    </div>
  );
};

export default LoadingState;

