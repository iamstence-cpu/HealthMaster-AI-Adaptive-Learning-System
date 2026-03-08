const fs = require('fs');
const crypto = require('crypto');

const algorithm = 'aes-256-gcm';

function encrypt(text, password) {
    const salt = crypto.randomBytes(16);
    const key = crypto.pbkdf2Sync(password, salt, 100000, 32, 'sha256');
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    
    let encrypted = cipher.update(text, 'utf8', 'base64');
    encrypted += cipher.final('base64');
    const authTag = cipher.getAuthTag();
    
    return {
        salt: salt.toString('base64'),
        iv: iv.toString('base64'),
        authTag: authTag.toString('base64'),
        data: encrypted
    };
}

function decrypt(encryptedObj, password) {
    const salt = Buffer.from(encryptedObj.salt, 'base64');
    const key = crypto.pbkdf2Sync(password, salt, 100000, 32, 'sha256');
    const iv = Buffer.from(encryptedObj.iv, 'base64');
    const authTag = Buffer.from(encryptedObj.authTag, 'base64');
    const decipher = crypto.createDecipheriv(algorithm, key, iv);
    decipher.setAuthTag(authTag);
    
    let decrypted = decipher.update(encryptedObj.data, 'base64', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
}

function encryptFile(inputPath, outputPath, password) {
    console.log(`正在加密: ${inputPath}`);
    const data = fs.readFileSync(inputPath, 'utf8');
    const encrypted = encrypt(data, password);
    fs.writeFileSync(outputPath, JSON.stringify(encrypted, null, 2));
    console.log(`加密完成: ${outputPath}`);
}

function decryptFile(inputPath, outputPath, password) {
    console.log(`正在解密: ${inputPath}`);
    const encryptedData = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
    const decrypted = decrypt(encryptedData, password);
    fs.writeFileSync(outputPath, decrypted);
    console.log(`解密完成: ${outputPath}`);
}

if (require.main === module) {
    const args = process.argv.slice(2);
    
    if (args.length < 3) {
        console.log('使用方法:');
        console.log('加密: node encrypt_banks.js encrypt <输入文件> <输出文件> <密码>');
        console.log('解密: node encrypt_banks.js decrypt <输入文件> <输出文件> <密码>');
        process.exit(1);
    }
    
    const action = args[0];
    const inputFile = args[1];
    const outputFile = args[2];
    const password = args[3];
    
    if (action === 'encrypt') {
        encryptFile(inputFile, outputFile, password);
    } else if (action === 'decrypt') {
        decryptFile(inputFile, outputFile, password);
    } else {
        console.log('未知操作，请使用 encrypt 或 decrypt');
        process.exit(1);
    }
}

module.exports = { encrypt, decrypt, encryptFile, decryptFile };
