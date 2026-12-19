export default function ErrorMessage({
  message = 'Something went wrong while fetching data.',
  onRetry,
}) {
  return (
    <div className="error-box" role="alert">
      <h2>Oops!</h2>
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}
