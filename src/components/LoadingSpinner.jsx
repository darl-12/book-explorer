function LoadingSpinner({ label = 'Loading books...' }) {
  return (
    <div className="state-block">
      <div className="spinner" />
      <p>{label}</p>
    </div>
  )
}

export default LoadingSpinner