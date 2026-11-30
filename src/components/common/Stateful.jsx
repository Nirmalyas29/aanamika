export const Loading = ({ label = 'Loading…' }) => (
  <p role="status" className="py-16 text-center text-ink/60">{label}</p>
);
export const ErrorMsg = ({ error }) => (
  <p role="alert" className="py-16 text-center text-clay-600">Something went wrong: {error?.message ?? 'please try again.'}</p>
);
