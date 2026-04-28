import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { getAllLivres, addLivre } from '../api/api'

const s = {
  title: { fontFamily:"'DM Serif Display',serif", fontSize:'1.8rem', fontWeight:400, marginBottom:'1.5rem' },
  card: { background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', padding:'1.5rem', marginBottom:'1.25rem' },
  label: { display:'block', fontSize:'13px', color:'var(--muted)', marginBottom:'6px', marginTop:'12px' },
  input: { width:'100%', padding:'9px 12px', border:'1px solid var(--border)', borderRadius:'var(--radius)', fontSize:'14px', background:'var(--surface)', color:'var(--text)', outline:'none' },
  btn: { padding:'9px 20px', background:'var(--green)', color:'#fff', border:'none', borderRadius:'var(--radius)', fontSize:'14px', fontWeight:500, cursor:'pointer', marginTop:'12px' },
  divider: { height:'1px', background:'var(--border)', margin:'1.25rem 0' },
  th: { textAlign:'left', padding:'9px 12px', fontSize:'12px', color:'var(--muted)', fontWeight:500, textTransform:'uppercase', letterSpacing:'0.05em', background:'#fafaf8', borderBottom:'1px solid var(--border)' },
  td: { padding:'10px 12px', fontSize:'14px', borderBottom:'1px solid var(--border)' },
  alert: (ok) => ({ padding:'10px 14px', borderRadius:'var(--radius)', fontSize:'13px', marginBottom:'1rem', background: ok?'var(--success-bg)':'var(--error-bg)', color: ok?'var(--success-text)':'var(--error-text)' }),
}

export default function Livres() {
  const [livres, setLivres] = useState([])
  const [form, setForm] = useState({ isbn:'', titre:'', anneeParution:0 })
  const [msg, setMsg] = useState(null)

  const load = () => getAllLivres().then(setLivres).catch(() => setMsg({ ok:false, text:'Erreur de connexion au backend.' }))
  useEffect(() => { load() }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async () => {
    if (!form.isbn.trim() || !form.titre.trim()) { setMsg({ ok:false, text:'Veuillez remplir tous les champs.' }); return }
    try {
      await addLivre(form.isbn.trim(), form.titre.trim(), form.anneeParution)
      setForm({ isbn:'', titre:'', anneeParution:0 })
      setMsg({ ok:true, text:'Livre ajouté avec succès !' })
      load()
    } catch { setMsg({ ok:false, text:'Erreur lors de l\'ajout (ISBN déjà existant ?).' }) }
    setTimeout(() => setMsg(null), 3000)
  }

  const inputProps = (k) => ({
    style: s.input,
    value: form[k],
    onChange: e => set(k, e.target.value),
    onFocus: e => e.target.style.borderColor='var(--accent)',
    onBlur: e => e.target.style.borderColor='var(--border)',
  })

  return (
    <Layout>
      <h1 style={s.title}>Gestion des Livres</h1>
      {msg && <div style={s.alert(msg.ok)}>{msg.text}</div>}

      <div style={s.card}>
        <div style={s.divider} />
        <label style={{ ...s.label, marginTop:0 }}>ISBN :</label>
        <input {...inputProps('isbn')} placeholder="Ex: 978-3-16-148410-0" />
        <label style={s.label}>Titre :</label>
        <input {...inputProps('titre')} placeholder="Ex: Les Misérables" />
        <label style={s.label}>Année de parution :</label>
        <input {...inputProps('anneeParution')} type="number" />
        <button style={s.btn} onClick={submit}
          onMouseEnter={e => e.target.style.background='var(--green-hover)'}
          onMouseLeave={e => e.target.style.background='var(--green)'}>
          Ajouter
        </button>
        <div style={s.divider} />

        <h2 style={{ fontSize:'1rem', fontWeight:500, marginBottom:'12px' }}>Liste des Livres</h2>
        <div style={{ border:'1px solid var(--border)', borderRadius:'var(--radius)', overflow:'hidden' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr>
                <th style={s.th}>ISBN</th>
                <th style={s.th}>Titre</th>
                <th style={s.th}>Année de parution</th>
              </tr>
            </thead>
            <tbody>
              {livres.length === 0 ? (
                <tr><td colSpan={3} style={{ ...s.td, textAlign:'center', color:'var(--muted)', padding:'1.5rem' }}>Aucun livre enregistré.</td></tr>
              ) : livres.map(l => (
                <tr key={l.isbn}>
                  <td style={s.td}>{l.isbn}</td>
                  <td style={s.td}>{l.titre}</td>
                  <td style={s.td}>{l.anneeParution}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  )
}
