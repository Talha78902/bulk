export default function Shell({ emoji, title, desc, wide = false, children }) {
  return (
    <div className={wide ? 'app-wide' : 'app'}>
      <div className="title">
        {emoji} {title}
      </div>
      {desc && (
        <p className="muted" style={{ marginBottom: 18, maxWidth: 640 }}>
          {desc}
        </p>
      )}
      {children}
    </div>
  )
}