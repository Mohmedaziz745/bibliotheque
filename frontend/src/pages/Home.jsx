import { useNavigate } from 'react-router-dom'

const s = {
  wrap: {
    minHeight: '100vh',
    background: 'var(--bg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
  },
  box: {
    width: '100%',
    maxWidth: '480px',
  },
  title: {
    fontFamily: "'DM Serif Display', serif",
    fontSize: '2.6rem',
    fontWeight: 400,
    color: 'var(--text)',
    marginBottom: '4px',
  },
  sub: {
    fontSize: '1rem',
    color: 'var(--muted)',
    marginBottom: '2rem',
  },
  card: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: '1.75rem',
  },
  menuLabel: {
    fontSize: '12px',
    color: 'var(--muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: '12px',
  },
  menuItem: {
    fontSize: '15px',
    fontWeight: 500,
    color: 'var(--text)',
    marginBottom: '4px',
  },
  menuSub: {
    fontSize: '13px',
    color: 'var(--muted)',
    marginBottom: '1.5rem',
  },
  divider: {
    height: '1px',
    background: 'var(--border)',
    margin: '1.25rem 0',
  },
  btn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: '100%',
    padding: '11px 16px',
    marginBottom: '10px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: 'var(--radius)',
    fontSize: '14px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background 0.15s',
  },
}

const NavBtn = ({ icon, label, color, onClick }) => (
  <button style={{ ...s.btn, background: color || '#2563eb' }} onClick={onClick}
    onMouseEnter={e => e.currentTarget.style.filter='brightness(0.9)'}
    onMouseLeave={e => e.currentTarget.style.filter='brightness(1)'}>
    <span>{icon}</span> {label}
  </button>
)

export default function Home() {
  const nav = useNavigate()
  return (
    <div style={s.wrap}>
      <div style={s.box}>
        <h1 style={s.title}>JavaEE 2025</h1>
        <p style={s.sub}>Bonjour Mme ghada</p>

        <div style={s.card}>
          <div style={s.divider} />
          <p style={s.menuLabel}>Menu : Gestion de la librairie VOTRE_NOM</p>
          <p style={s.menuItem}>Ajouter des livres</p>
          <p style={s.menuItem}>Ajouter des auteurs</p>
          <p style={s.menuSub}>Affectation des auteurs aux livres</p>
          <div style={s.divider} />

          <NavBtn icon="👤" label="Gérer les Auteurs"         onClick={() => nav('/auteurs')} />
          <NavBtn icon="📖" label="Gérer les Livres"          onClick={() => nav('/livres')} />
          <NavBtn icon="🔗" label="Affecter Auteurs aux Livres" onClick={() => nav('/affecter')} />
          <NavBtn icon="🗄️" label="Voir la Base de Données (H2)"
            color="#ea580c"
            onClick={() => window.open('http://localhost:8080/h2-console','_blank')} />
        </div>
      </div>
    </div>
  )
}
