import './Loading.css';

function Loading() {
  return (
    <div className="loading" role="status" aria-live="polite">
      <span className="loading__spinner" aria-hidden />
      <span className="loading__text">Loading weather…</span>
    </div>
  );
}

export default Loading;
