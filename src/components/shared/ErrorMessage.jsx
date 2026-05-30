export function ErrorMessage({ message, inline = false }) {
  if (!message) return null;
  const className = inline
    ? "error-message error-message--inline"
    : "error-message";
  return (
    <div className={className} role="alert">
      {message}
    </div>
  );
}
