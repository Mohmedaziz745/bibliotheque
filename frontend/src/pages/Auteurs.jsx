import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { getAllAuteurs, addAuteur } from '../api/api'

const s = {
  title: { fontFamily:"'DM Serif Display',serif", fontSize:'1.8rem', fontWeight:400, marginBottom:'1.5rem' },
  card: { background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', padding:'1.5rem', marginBottom:'1.25rem' },
  label: { display:'block', fontSize:'13px', color:'var(--muted)', marginBottom:'6px' },
  input: { width:'100%', padding:'9px 12px', border:'1px solid var(--border)', borderRadius:'var(--radius)', fontSize:'14px', background:'var(--surface)', color:'var(--text)', outline:'none' },
  btn: { padding:'9px 20px', background:'var(--green)', color:'#fff', border:'none', borderRadius:'var(--radius)', fontSize:'14px', fontWeight:500, cursor:'pointer', marginTop:'12px' },
  divider: { height:'1px', background:'var(--border)', margin:'1.25rem 0' },
  th: { textAlign:'left', padding:'9px 12px', fontSize:'12px', color:'var(--muted)', fontWeight:500, textTransform:'uppercase', letterSpacing:'0.05em', background:'#fafaf8', borderBottom:'1px solid var(--border)' },
  td: { padding:'10px 12px', fontSize:'14px', borderBottom:'1px solid var(--border)' },
  badge: { display:'inline-block', padding:'2px 10px', background:'#eff6ff', color:'#1e40af', borderRadius:'20px', fontSize:'12px', fontWeight:500 },
  alert: (ok) => ({ padding:'10px 14px', borderRadius:'var(--radius)', fontSize:'13px', marginBottom:'1rem', background: ok?'var(--success-bg)':'var(--error-bg)', color: ok?'var(--success-text)':'var(--error-text)' }),
}

export default function Auteurs() {
  const [auteurs, setAuteurs] = useState([])
  const [nom, setNom] = useState('')
  const [msg, setMsg] = useState(null)

  const load = () => getAllAuteurs().then(setAuteurs).catch(() => setMsg({ ok:false, text:'Erreur de connexion au backend.' }))

  useEffect(() => { load() }, [])

  const submit = async () => {
    if (!nom.trim()) { setMsg({ ok:false, text:'Veuillez saisir un nom et prénom.' }); return }
    try {
      await addAuteur(nom.trim())
      setNom('')
      setMsg({ ok:true, text:'Auteur ajouté avec succès !' })
      load()
    } catch { setMsg({ ok:false, text:'Erreur lors de l\'ajout.' }) }
    setTimeout(() => setMsg(null), 3000)
  }

  return (
    <Layout>
      <h1 style={s.title}>Gestion des Auteurs</h1>
      {msg && <div style={s.alert(msg.ok)}>{msg.text}</div>}

      <div style={s.card}>
        <label style={s.label}>Nom et prénom :</label>
        <input style={s.input} value={nom} onChange={e => setNom(e.target.value)}
          placeholder="Ex: Victor Hugo"
          onKeyDown={e => e.key==='Enter' && submit()}
          onFocus={e => e.target.style.borderColor='var(--accent)'}
          onBlur={e => e.target.style.borderColor='var(--border)'} />
        <button style={s.btn} onClick={submit}
          onMouseEnter={e => e.target.style.background='var(--green-hover)'}
          onMouseLeave={e => e.target.style.background='var(--green)'}>
          Ajouter
        </button>
      </div>

      <div style={s.divider} />
      <h2 style={{ fontSize:'1rem', fontWeight:500, marginBottom:'12px' }}>Liste des Auteurs</h2>

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', overflow:'hidden' }}>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead>
            <tr>
              <th style={s.th}>ID</th>
              <th style={s.th}>Nom et Prénom</th>
              <th style={s.th}>NbrePoints</th>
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
    </Layout>
  )
}
