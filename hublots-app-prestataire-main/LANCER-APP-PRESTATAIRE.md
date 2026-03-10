# Lancer l’app prestataire (Flutter)

## Différence backend / app

- **Backend (API)** = `hublots-api-master` → à lancer avec **`npm run dev`** (Node.js).
- **App prestataire** = ce dossier → à lancer avec **`flutter pub get`** puis **`flutter run`** (pas de `npm run dev` ici).

L’API doit tourner sur le PC (ou en ligne) pour que l’app puisse se connecter.

---

## 1. Activer le mode développeur (Windows)

Flutter a besoin des symlinks. Une seule fois sur ta machine :

1. Ouvre les paramètres développeur : `start ms-settings:developers`
2. Active **Mode développeur**.

---

## 2. Lancer l’app sur un téléphone physique (même Wi‑Fi)

- L’API tourne sur le PC : dans `hublots-api-master` → `npm run dev`.
- Dans `lib/services/auth.dart`, l’URL est réglée sur l’IP de ton PC : **192.168.137.2** (Wi‑Fi 2).
- PC et téléphone doivent être sur le **même réseau Wi‑Fi** (ou partage de connexion depuis le PC).
- Si ton PC a une autre IP (autre box / Wi‑Fi), modifie `kApiBaseUrl` dans `auth.dart` (ex. `http://192.168.1.xx:8080/api`).

Ensuite :

```powershell
cd C:\Users\FABRICIA\Downloads\projet_linka\projet_linka\hublots-app-prestataire-main
flutter pub get
flutter run
```

Choisis ton téléphone (connecté en USB avec débogage USB activé, ou détecté par Wi‑Fi).

---

## 3. Pare-feu Windows

Si le téléphone ne joint pas l’API, autorise le port **8080** dans le pare-feu Windows pour le réseau privé.

---

## 4. Passer l’API en ligne (déploiement)

Quand tu déploieras le backend (ex. Railway), remplace dans `lib/services/auth.dart` :

```dart
const String kApiBaseUrl = 'https://votre-api.railway.app/api';
```

Puis recompile l’app (`flutter run` ou build release).
