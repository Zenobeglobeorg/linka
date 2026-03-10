// Script pour réinitialiser le mot de passe admin
const { MongoClient } = require("mongodb");
const crypto = require("crypto");

const MONGO_URI = "mongodb+srv://lumina_db_user:lumina_db@luminadb.w1m6nyq.mongodb.net/?appName=luminadb";

// Hashage scrypt - salt comme STRING hex (méthode standard NestJS)
function hashPassword(password) {
  return new Promise((resolve, reject) => {
    const salt = crypto.randomBytes(10).toString("hex"); // salt as hex STRING
    crypto.scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) reject(err);
      resolve(`${salt}.${derivedKey.toString("hex")}`);
    });
  });
}

async function resetAdminPassword() {
  const client = new MongoClient(MONGO_URI);
  
  try {
    console.log("Connexion à MongoDB...");
    await client.connect();
    console.log("Connecté!");

    const db = client.db("hublots_db");
    const users = db.collection("users");

    const admin = await users.findOne({ email: "admin@example.com" });
    
    if (admin) {
      console.log("Admin trouvé:", admin.email);
      
      const newPassword = await hashPassword("Admin123!");
      console.log("Nouveau hash:", newPassword);
      
      await users.updateOne(
        { email: "admin@example.com" },
        { 
          $set: { 
            password: newPassword,
            updatedAt: new Date()
          } 
        }
      );
      
      console.log("\n? Mot de passe réinitialisé!");
      console.log("Email: admin@example.com");
      console.log("Mot de passe: Admin123!");
    }

  } catch (error) {
    console.error("Erreur:", error.message);
  } finally {
    await client.close();
  }
}

resetAdminPassword();
