import { useNavigate } from 'react-router-dom'

const styles = {
  wrap: {
    minHeight: '100vh',
    background: 'var(--bg)',
    padding: '2.5rem 1.5rem',
  },
  inner: {
    maxWidth: '720px',
    margin: '0 auto',
  },
  back: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    color: 'var(--accent)',
    background: 'none',
    border: 'none',
    padding: '0',
    cursor: 'pointer',
    marginBottom: '1.5rem',
    fontFamily: 'inherit',
  }
}

export default function Layout({ children, showBack = true }) {
  const nav = useNavigate()
  return (
    <div style={styles.wrap}>
      <div style={styles.inner}>
        {showBack && (
          <button style={styles.back} onClick={() => nav('/')}>
            ← Retour au Menu
          </button>
        )}
        {children}
      </div>
    </div>
  )
}
