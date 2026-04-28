import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { getAllAuteurs, getAllLivres, affecterAuteur } from '../api/api'

const s = {
  title: { fontFamily:"'DM Serif Display',serif", fontSize:'1.8rem', fontWeight:400, marginBottom:'4px' },
  hint: { fontSize:'12px', color:'var(--muted)', marginBottom:'1.5rem' },
  card: { background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', padding:'1.5rem' },
  label: { display:'block', fontSize:'13px', color:'var(--muted)', marginBottom:'6px', marginTop:'14px' },
  select: { width:'auto', minWidth:'200px', padding:'8px 12px', border:'1px solid var(--border)', borderRadius:'var(--radius)', fontSize:'14px', background:'var(--surface)', color:'var(--text)', outline:'none' },
  btn: { padding:'9px 20px', background:'var(--accent)', color:'#fff', border:'none', borderRadius:'var(--radius)', fontSize:'14px', fontWeight:500, cursor:'pointer', marginTop:'16px' },
  divider: { height:'1px', background:'var(--border)', margin:'1.25rem 0' },
  th: { textAlign:'left', padding:'9px 12px', fontSize:'12px', color:'var(--muted)', fontWeight:500, textTransform:'uppercase', letterSpacing:'0.05em', background:'#fafaf8', borderBottom:'1px solid var(--border)' },
  td: { padding:'10px 12px', fontSize:'14px', borderBottom:'1px solid var(--border)' },
  badge: { display:'inline-block', padding:'2px 10px', background:'#eff6ff', color:'#1e40af', borderRadius:'20px', fontSize:'12px', fontWeight:500 },
  alert: (ok) => ({ padding:'10px 14px', borderRadius:'var(--radius)', fontSize:'13px', marginBottom:'1rem', background: ok?'var(--success-bg)':'var(--error-bg)', color: ok?'var(--success-text)':'var(--error-text)' }),
}

export default function Affecter() {
  const [auteurs, setAuteurs] = useState([])
  const [livres, setLivres] = useState([])
  const [isbn, setIsbn] = useState('')
  const [auteurId, setAuteurId] = useState('')
  const [msg, setMsg] = useState(null)

  const load = () => {
    getAllAuteurs().then(setAuteurs)
    getAllLivres().then(setLivres)
  }
  useEffect(() => { load() }, [])

  const submit = async () => {
    if (!isbn || !auteurId) { setMsg({ ok:false, text:'Veuillez sélectionner un livre et un auteur.' }); return }
    try {
      await affecterAuteur(isbn, auteurId)
      setMsg({ ok:true, text:'Affectation réussie ! +10 points à l\'auteur.' })
      load()
    } catch { setMsg({ ok:false, text:'Erreur (association déjà existante ?).' }) }
    setTimeout(() => setMsg(null), 3000)
  }

  return (
    <Layout>
      <h1 style={s.title}>Affectation Auteur</h1>
      <p style={s.hint}>localhost:8080/livre/affecterAuteur</p>
      {msg && <div style={s.alert(msg.ok)}>{msg.text}</div>}

      <div style={s.card}>
        <div style={s.divider} />
        <h2 style={{ fontSize:'0.95rem', fontWeight:500 }}>Affectation des auteurs aux livres</h2>

        <label style={s.label}>Livre :</label>
        <select style={s.select} value={isbn} onChange={e => setIsbn(e.target.value)}>
          <option value="">Sélectionner un livre</option>
          {livres.map(l => <option key={l.isbn} value={l.isbn}>{l.titre}</option>)}
        </select>

        <label style={s.label}>Auteur :</label>
        <select style={s.select} value={auteurId} onChange={e => setAuteurId(e.target.value)}>
          <option value="">Sélectionner un auteur</option>
          {auteurs.map(a => <option key={a.id} value={a.id}>{a.nomPrenom}</option>)}
        </select>

        <br />
        <button style={s.btn} onClick={submit}
          onMouseEnter={e => e.target.style.background='var(--accent-hover)'}
          onMouseLeave={e => e.target.style.background='var(--accent)'}>
          Ajouter
        </button>

        <div style={s.divider} />
        <h2 style={{ fontSize:'0.95rem', fontWeight:500, marginBottom:'12px' }}>Liste de tous les auteurs</h2>

        <div style={{ border:'1px solid var(--border)', borderRadius:'var(--radius)', overflow:'hidden' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr>
                <th style={s.th}>Id</th>
                <th style={s.th}>Nom Prénom</th>
                <th style={s.th}>Points</th>
              </tr>
            </thead>
            <tbody>
              {auteurs.length === 0 ? (
                <tr><td colSpan={3} style={{ ...s.td, textAlign:'center', color:'var(--muted)', padding:'1.5rem' }}>Aucun auteur enregistré.</td></tr>
              ) : auteurs.map(a => (
                <tr key={a.id}>
                  <td style={s.td}>{a.id}</td>
                  <td style={s.td}>{a.nomPrenom}</td>
                  <td style={s.td}><span style={s.badge}>{a.nbrePoints}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  )
}
