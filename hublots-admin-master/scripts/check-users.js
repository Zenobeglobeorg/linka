const { MongoClient } = require('mongodb');

async function checkUsers() {
  const client = new MongoClient('mongodb+srv://lumina_db_user:lumina_db@luminadb.w1m6nyq.mongodb.net/?appName=luminadb');
  await client.connect();
  
  const users = client.db('test').collection('users');
  const allUsers = await users.find({}).toArray();
  
  console.log('Tous les utilisateurs:');
  allUsers.forEach(u => {
    console.log('- Email:', u.email);
    console.log('  Hash:', u.password ? u.password.substring(0, 70) + '...' : 'N/A');
    console.log('  Roles:', u.roles);
    console.log('');
  });
  
  await client.close();
}

checkUsers();
