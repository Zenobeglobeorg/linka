const crypto = require('crypto');

// Hash original
const originalHash = '4cb1011ba9b5dc469578.ebb2105e5a901627029dd751822bac1ba51d55db122254011e1f53ad304968363a9a77ef6d7a59908d7ea69727e0422e28f238a448952ab7536363ad8767fa88';
const [salt, hash] = originalHash.split('.');

console.log('Analyse du hash original:');
console.log('Salt length:', salt.length, 'chars =', salt.length / 2, 'bytes');
console.log('Hash length:', hash.length, 'chars =', hash.length / 2, 'bytes');

// Le salt fait 20 chars = 10 bytes (pas 16 bytes standard)
// Le hash fait 128 chars = 64 bytes

// Test avec différents paramètres scrypt
async function testScrypt() {
  const password = 'test123';
  
  // Paramètre standard : keylen = 64
  const salt16 = crypto.randomBytes(16).toString('hex');
  const salt10 = crypto.randomBytes(10).toString('hex');
  
  console.log('\nNouveau salt 16 bytes:', salt16, '(', salt16.length, 'chars)');
  console.log('Nouveau salt 10 bytes:', salt10, '(', salt10.length, 'chars)');
  
  // Le backend utilise probablement 10 bytes de salt
  crypto.scrypt(password, salt10, 64, (err, key) => {
    if (err) throw err;
    const newHash = `${salt10}.${key.toString('hex')}`;
    console.log('\nHash généré avec salt 10 bytes:', newHash);
    console.log('Format identique à l\'original:', newHash.split('.')[0].length === salt.length);
  });
}

testScrypt();
