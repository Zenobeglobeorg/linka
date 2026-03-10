/**
 * Script pour réinitialiser le mot de passe de l'admin en base MongoDB.
 * Utilise la même fonction de hachage (scrypt) que le backend.
 *
 * Usage :
 *   node reset-admin-password.js
 *
 * Modifie NEW_PASSWORD ci-dessous avant de lancer.
 */

const { scryptSync, randomBytes } = require("crypto");
const { MongoClient } = require("mongodb");
require("dotenv").config();

// ── Configuration ────────────────────────────────────────────────────────────
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";
const DB_NAME = process.env.MONGO_INITDB_DATABASE || "hublots";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@example.com";
const BCRYPT_SALT = parseInt(process.env.BCRYPT_SALT || "10");

// Modifie ce mot de passe à ta guise avant de lancer le script
const NEW_PASSWORD = "Admin@2026!";
// ─────────────────────────────────────────────────────────────────────────────

function hashPassword(password, saltBase) {
  const salt = randomBytes(saltBase).toString("hex");
  const hashedPassword = scryptSync(password, salt, 64).toString("hex");
  return `${salt}.${hashedPassword}`;
}

async function main() {
  const client = new MongoClient(MONGO_URI);
  try {
    await client.connect();
    console.log(`Connecté à MongoDB : ${MONGO_URI}`);

    const db = client.db(DB_NAME);
    const users = db.collection("users");

    const admin = await users.findOne({ email: ADMIN_EMAIL });
    if (!admin) {
      console.error(`Aucun utilisateur trouvé avec l'email : ${ADMIN_EMAIL}`);
      process.exit(1);
    }

    console.log(`Utilisateur trouvé : ${admin.fullname} (${admin.email})`);

    const newHash = hashPassword(NEW_PASSWORD, BCRYPT_SALT);
    await users.updateOne(
      { email: ADMIN_EMAIL },
      { $set: { password: newHash, isActive: true, isOTPVerified: true } }
    );

    console.log(`\nMot de passe mis a jour avec succes !`);
    console.log(`Email    : ${ADMIN_EMAIL}`);
    console.log(`Password : ${NEW_PASSWORD}`);
    console.log(`\nTu peux maintenant te connecter avec ces identifiants.`);
  } catch (err) {
    console.error("Erreur :", err.message);
  } finally {
    await client.close();
  }
}

main();
