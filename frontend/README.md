# 📚 Bibliothèque - TP2 JavaEE

Projet complet avec backend Spring Boot + frontend React/Vite.

---

## 🚀 Lancer le projet

### 1. Backend Spring Boot (IntelliJ)

```
Ouvrir le dossier : bibliotheque/
Lancer : BibliothequeApplication.java
URL backend : http://localhost:8080
Console H2  : http://localhost:8080/h2-console
  → JDBC URL : jdbc:h2:mem:bibliothequedb
  → User: sa / Password: (vide)
```

### 2. Frontend React (Terminal)

```bash
cd bibliotheque-frontend
npm install
npm run dev
```

Ouvrir : **http://localhost:3000**

---

## 📁 Structure

```
bibliotheque/                    ← Spring Boot (IntelliJ)
├── pom.xml
└── src/main/java/com/bibliotheque/
    ├── BibliothequeApplication.java
    ├── model/        Auteur.java, Livre.java
    ├── repository/   AuteurRepository, LivreRepository
    └── controller/   AuteurRestController, LivreRestController

bibliotheque-frontend/           ← React + Vite (npm run dev)
├── package.json
├── vite.config.js               ← proxy /api → localhost:8080
└── src/
    ├── api/api.js               ← appels axios vers Spring Boot
    ├── pages/  Home, Auteurs, Livres, Affecter
    └── components/ Layout
```

---

## 🔌 API REST (Spring Boot)

| Méthode | URL | Description |
|---------|-----|-------------|
| GET  | /auteur/all | Liste tous les auteurs |
| POST | /auteur/ajouter?nomPrenom=X | Ajoute un auteur |
| GET  | /livre/all | Liste tous les livres |
| POST | /livre/ajouter?isbn=X&titre=Y&anneeParution=Z | Ajoute un livre |
| POST | /livre/affecter?isbnLivre=X&idAuteur=Y | Affecte auteur au livre (+10 pts) |

---

## ⚙️ Comment ça marche

- Le frontend tourne sur **port 3000**
- Le backend tourne sur **port 8080**
- Vite proxy redirige `/api/*` → `http://localhost:8080/*`
- Pas de CORS problem grâce au `@CrossOrigin` dans les controllers
