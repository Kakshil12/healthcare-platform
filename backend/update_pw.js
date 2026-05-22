const bcrypt = require('bcrypt');
const mysql = require('mysql2/promise');

async function updatePassword() {
  try {
    const hash = await bcrypt.hash('Password@123', 12);
    const conn = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'Kakshil@1234',
      database: 'healthcare_db'
    });
    
    const [result] = await conn.execute(
      'UPDATE user SET password_hash = ? WHERE email = ?',
      [hash, 'dv6106@gmail.com']
    );
    
    if (result.affectedRows > 0) {
      console.log('Successfully updated password to: Password@123');
    } else {
      console.log('User not found!');
    }
    
    await conn.end();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

updatePassword();
