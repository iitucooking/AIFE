export default function Message({ text, loading = false, children }) {
  return (
    <div className="message" role="status">
      {loading && <span className="spinner" />}
      <p>{text}</p>
      {children}
    </div>
  )
}
