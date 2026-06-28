export default function Loading({ label = 'Đang tải dữ liệu...' }) {
  return (
    <div className="loading-box" role="status" aria-live="polite">
      <span className="spinner" />
      <span>{label}</span>
    </div>
  );
}
