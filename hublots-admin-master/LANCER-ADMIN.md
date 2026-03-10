# Lancer l'interface Admin (hublots-admin-master)

## Prérequis

- **L'API doit tourner** sur `http://localhost:8080` (hublots-api-master avec `npm run dev`).
- Node.js 18+.

---

## Commandes

Ouvrez un **nouveau terminal** (gardez l'API qui tourne dans l'autre) :

```powershell
cd C:\Users\FABRICIA\Downloads\projet_linka\projet_linka\hublots-admin-master
npm install
npm run dev
```

---

## Accès

- **Interface admin** : [http://localhost:3000](http://localhost:3000)

La page de connexion utilise l'API pour l'authentification. Les identifiants admin sont ceux définis dans le `.env` de l'API (ex. `ADMIN_EMAIL`, `ADMIN_PASSWORD`).

---

## Ordre des projets

1. ✅ **hublots-api-master** – déjà lancé (port 8080)
2. **hublots-admin-master** – à lancer maintenant (port 3000)
3. Ensuite : hublots-web-dev, apps Flutter selon besoin
