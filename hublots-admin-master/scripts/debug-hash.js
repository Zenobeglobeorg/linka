const crypto = require('crypto');

// Hash original (qui devrait fonctionner)
const originalHash = '4cb1011ba9b5dc469578.ebb2105e5a901627029dd751822bac1ba51d55db122254011e1f53ad304968363a9a77ef6d7a59908d7ea69727e0422e28f238a448952ab7536363ad8767fa88';
const [saltHex, hashHex] = originalHash.split('.');

console.log('=== Analyse du hash original ===');
console.log('Salt hex:', saltHex);
console.log('Hash hex:', hashHex);

// Testons différentes méthodes de vérification
const testPassword = 'test123'; // On ne connaît pas le vrai mot de passe

// Le backend NestJS utilise peut-être :
// 1. scrypt avec salt hex string
// 2. scrypt avec salt Buffer (converti depuis hex)

async function testVerification() {
  // Méthode 1: salt comme string hex directement
  console.log('\n=== Test Méthode 1: salt as hex string ===');
  crypto.scrypt(testPassword, saltHex, 64, (err, key) => {
    if (err) throw err;
    console.log('Hash généré:', key.toString('hex').substring(0, 50) + '...');
  });
  
  // Méthode 2: salt converti en Buffer depuis hex
  console.log('\n=== Test Méthode 2: salt as Buffer from hex ===');
  const saltBuffer = Buffer.from(saltHex, 'hex');
  crypto.scrypt(testPassword, saltBuffer, 64, (err, key) => {
    if (err) throw err;
    console.log('Hash généré:', key.toString('hex').substring(0, 50) + '...');
  });
}

testVerification();

// Générons un nouveau hash pour Admin123!
console.log('\n=== Génération nouveau hash pour Admin123! ===');

// Méthode qui devrait être compatible avec le backend
function generateHash(password) {
  const salt = crypto.randomBytes(10);
  const saltHex = salt.toString('hex');
  
  return new Promise((resolve) => {
    // Essayons avec le salt hex string (le plus courant dans NestJS)
    crypto.scrypt(password, saltHex, 64, (err, key) => {
      if (err) throw err;
      const hash = `${saltHex}.${key.toString('hex')}`;
      console.log('Nouveau hash (salt as string):', hash);
      resolve(hash);
    });
  });
}

generateHash('Admin123!');
