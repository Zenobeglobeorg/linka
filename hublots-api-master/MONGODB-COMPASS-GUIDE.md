# Guide MongoDB Compass – Connexion et base pour Hublots

Vous avez **MongoDB Compass** installé. Ce guide vous permet de vous connecter et de récupérer ce qu’il faut pour l’API.

---

## 1. Vérifier que le serveur MongoDB tourne

Compass est l’interface graphique ; il faut aussi que le **serveur MongoDB** soit démarré.

### Sur Windows

- **Si MongoDB a été installé avec l’installateur** : le serveur tourne souvent comme service Windows.
  - Ouvrez **Services** (Win + R → `services.msc` → Entrée).
  - Cherchez **MongoDB** ou **MongoDB Server**.
  - Si le statut n’est pas « En cours d’exécution », clic droit → Démarrer.

- **Pour tester** : ouvrez Compass. Si vous pouvez vous connecter (étape 2), le serveur tourne.

- **Si la connexion échoue** : installez le serveur MongoDB Community depuis [MongoDB – Télécharger](https://www.mongodb.com/try/download/community) (option « MongoDB Community Server »), puis redémarrez le service.

---

## 2. Se connecter avec MongoDB Compass

1. Ouvrez **MongoDB Compass**.

2. Dans l’écran d’accueil, vous voyez un champ **« URI de connexion »** ou **« Connection string »**.

3. Utilisez exactement :
   ```text
   mongodb://localhost:27017
   ```
   (Sans identifiant ni mot de passe pour une installation locale par défaut.)

4. Cliquez sur **Connect** (ou **Connexion**).

5. Si la connexion réussit, vous voyez une liste de bases (éventuellement vide au début). C’est bon, le serveur fonctionne.

---

## 3. Ce qu’il faut pour l’API Hublots (déjà en place)

Pour que l’API se connecte à MongoDB, il faut une **chaîne de connexion** et un **nom de base**. C’est déjà configuré dans le fichier **`.env`** du projet :

| Élément            | Valeur dans `.env`        | Rôle                          |
|--------------------|---------------------------|-------------------------------|
| Chaîne de connexion| `MONGO_URI=mongodb://localhost:27017` | Connexion au serveur MongoDB |
| Nom de la base     | `MONGO_INITDB_DATABASE=hublots`       | Nom de la base utilisée par l’API |

Vous n’avez **rien à copier-coller** ailleurs : l’API utilise déjà ces valeurs.

---

## 4. Faut-il créer la base ou les collections ?

**Non.** Avec MongoDB :

- La base **`hublots`** est créée automatiquement la première fois que l’API écrit des données (par exemple à la première inscription ou création de contenu).
- Les **collections** (équivalent des « tables ») sont aussi créées automatiquement par l’API (users, services, etc.).

Vous n’avez donc **pas besoin de créer la base à la main** dans Compass pour que l’API fonctionne.

---

## 5. Voir la base après avoir lancé l’API

Une fois l’API démarrée (`npm run dev`) et qu’au moins une action a été faite (ex. connexion admin, création d’un utilisateur) :

1. Dans Compass, connectez-vous avec `mongodb://localhost:27017`.
2. Dans la liste des bases à gauche, vous devriez voir **`hublots`**.
3. Cliquez sur **hublots** pour voir les collections (users, services, etc.) et explorer les données.

---

## 6. Si vous avez un mot de passe sur MongoDB (cas peu fréquent en local)

Si vous avez configuré un utilisateur et un mot de passe pour MongoDB, la chaîne dans `.env` doit ressembler à :

```env
MONGO_URI=mongodb://VOTRE_USER:VOTRE_MOT_DE_PASSE@localhost:27017
```

Dans Compass, vous utiliseriez la même chose dans l’URI (en remplaçant `VOTRE_USER` et `VOTRE_MOT_DE_PASSE`). Pour une installation locale standard, ce n’est en général pas nécessaire.

---

## Récapitulatif

1. Démarrer le serveur MongoDB (service Windows ou installateur).
2. Dans Compass : se connecter avec **`mongodb://localhost:27017`**.
3. Ne rien créer à la main : l’API crée la base **`hublots`** et les collections au besoin.
4. Votre **`.env`** contient déjà la bonne **MONGO_URI** et le bon **MONGO_INITDB_DATABASE** pour l’API.

Une fois Compass connecté à `localhost:27017`, vous pouvez lancer l’API avec `npm run dev` dans le dossier `hublots-api-master`.
