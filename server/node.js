const bcrypt = require('bcryptjs');

async function hashPassword() {
    const plainTextPassword = 'YOUR_PASSWORD_HERE'; // Replace this with each password you need to hash
    const hashedPassword = await bcrypt.hash(plainTextPassword, 10);
    console.log(hashedPassword);
    // Use the logged hashed password to update your database
}

hashPassword();
