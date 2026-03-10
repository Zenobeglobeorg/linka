# Lancer l'API Hublots (hublots-api-master)

## Priorité : ce projet est le backend. Sans lui, l’admin et les apps ne peuvent pas communiquer.

---

## 1. Prérequis

- **Node.js** : 18 ou 20 recommandé (vous avez Node 22 ; en général ça fonctionne quand même).
- **MongoDB** : doit être installé et démarré en local, **ou** vous pouvez utiliser MongoDB Atlas (gratuit).

---

## 2. MongoDB

### Option A – MongoDB en local (Windows)

- Si MongoDB est installé : démarrez le service MongoDB (Services Windows ou `mongod`).
- Sinon : installez [MongoDB Community](https://www.mongodb.com/try/download/community) ou utilisez l’option B.

### Option B – MongoDB Atlas (cloud, gratuit)

1. Créez un compte sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Créez un cluster gratuit et récupérez l’URL de connexion (ex. `mongodb+srv://user:pass@cluster.xxxxx.mongodb.net/`).
3. Dans le fichier **`.env`** à la racine de `hublots-api-master`, remplacez la ligne `MONGO_URI` par cette URL, par exemple :
   ```env
   MONGO_URI=mongodb+srv://votre_user:votre_mot_de_passe@cluster0.xxxxx.mongodb.net/hublots?retryWrites=true&w=majority
   ```

---

## 3. Fichier `.env`

Un fichier **`.env`** a été créé avec des valeurs pour le développement local.

- **MongoDB local** : `MONGO_URI=mongodb://localhost:27017` (par défaut).
- Si votre MongoDB a un utilisateur/mot de passe :  
  `MONGO_URI=mongodb://user:password@localhost:27017`
- Vérifiez que `MONGO_INITDB_DATABASE=hublots` vous convient (sinon modifiez).

---

## 4. Commandes pour lancer l’API

Ouvrez un terminal dans le dossier du projet et exécutez :

```powershell
cd C:\Users\FABRICIA\Downloads\projet_linka\projet_linka\hublots-api-master
npm install
npm run dev
```

- **Première fois** : `npm install` peut prendre 1–2 minutes.
- **Ensuite** : `npm run dev` démarre l’API en mode watch (rechargement automatique à chaque modification).

---

## 5. Vérifier que l’API tourne

- **Serveur** : [http://localhost:8080](http://localhost:8080)
- **Documentation Swagger** : [http://localhost:8080/api](http://localhost:8080/api)

Si vous voyez la page Swagger avec la liste des routes, l’API fonctionne.

---

## 6. En cas d’erreur

| Erreur | Solution |
|--------|----------|
| `MongoServerSelectionError` / connexion MongoDB refusée | Vérifiez que MongoDB est démarré (local) ou que l’URL Atlas dans `.env` est correcte. |
| `Port 8080 already in use` | Fermez l’autre application qui utilise le port 8080, ou définissez `PORT=8081` dans `.env` et relancez. |
| `npm install` échoue | Lancez le terminal en tant qu’administrateur ou désactivez temporairement l’antivirus. |

---

## 7. Prochaine étape

Une fois l’API lancée et Swagger accessible, on pourra lancer **hublots-admin-master** (interface d’administration) qui se connecte à cette API.
