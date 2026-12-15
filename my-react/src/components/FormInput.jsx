export default function FormInput({ label, error, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input {...props} aria-invalid={!!error} />
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}
