const { MongoClient } = require('mongodb');

async function listDatabases() {
  const client = new MongoClient('mongodb+srv://lumina_db_user:lumina_db@luminadb.w1m6nyq.mongodb.net/?appName=luminadb');
  await client.connect();
  
  const adminDb = client.db().admin();
  const dbs = await adminDb.listDatabases();
  
  console.log('Bases de données disponibles:');
  dbs.databases.forEach(db => {
    console.log(' -', db.name);
  });
  
  // Chercher les utilisateurs dans toutes les bases
  for (const db of dbs.databases) {
    if (db.name !== 'admin' && db.name !== 'local') {
      const database = client.db(db.name);
      const collections = await database.listCollections().toArray();
      const hasUsers = collections.some(c => c.name === 'users');
      if (hasUsers) {
        const users = await database.collection('users').find({}).toArray();
        console.log(`\nBase "${db.name}" - ${users.length} utilisateur(s):`);
        users.forEach(u => console.log('  - ' + u.email));
      }
    }
  }
  
  await client.close();
}

listDatabases();
