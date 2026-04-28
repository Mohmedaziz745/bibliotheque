import axios from 'axios'

// Le proxy Vite redirige /api/* vers http://localhost:8080/*
const BASE = '/api'

// ─── AUTEURS ───────────────────────────────────────────────
export const getAllAuteurs = () =>
  axios.get(`${BASE}/auteur/all`).then(r => r.data)

export const addAuteur = (nomPrenom) =>
  axios.post(`${BASE}/auteur/ajouter`, null, { params: { nomPrenom } }).then(r => r.data)

// ─── LIVRES ────────────────────────────────────────────────
export const getAllLivres = () =>
  axios.get(`${BASE}/livre/all`).then(r => r.data)

export const addLivre = (isbn, titre, anneeParution) =>
  axios.post(`${BASE}/livre/ajouter`, null, {
    params: { isbn, titre, anneeParution }
  }).then(r => r.data)

// ─── AFFECTATION ───────────────────────────────────────────
export const affecterAuteur = (isbnLivre, idAuteur) =>
  axios.post(`${BASE}/livre/affecter`, null, {
    params: { isbnLivre, idAuteur }
  }).then(r => r.data)
