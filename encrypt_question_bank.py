import json
import base64
import os
from cryptography.fernet import Fernet
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

def generate_key(password: str, salt: bytes) -> bytes:
    kdf = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        iterations=100000,
    )
    return base64.urlsafe_b64encode(kdf.derive(password.encode()))

def encrypt_file(input_path: str, output_path: str, password: str):
    salt = os.urandom(16)
    
    with open(input_path, 'r', encoding='utf-8') as f:
        data = f.read()
    
    key = generate_key(password, salt)
    fernet = Fernet(key)
    encrypted_data = fernet.encrypt(data.encode('utf-8'))
    
    result = {
        'salt': base64.b64encode(salt).decode('utf-8'),
        'data': base64.b64encode(encrypted_data).decode('utf-8')
    }
    
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(result, f)
    
    print(f"加密完成: {input_path} -> {output_path}")

def decrypt_file(input_path: str, output_path: str, password: str):
    with open(input_path, 'r', encoding='utf-8') as f:
        result = json.load(f)
    
    salt = base64.b64decode(result['salt'])
    encrypted_data = base64.b64decode(result['data'])
    
    key = generate_key(password, salt)
    fernet = Fernet(key)
    decrypted_data = fernet.decrypt(encrypted_data)
    
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(decrypted_data.decode('utf-8'))
    
    print(f"解密完成: {input_path} -> {output_path}")

if __name__ == '__main__':
    import sys
    
    if len(sys.argv) < 4:
        print("使用方法:")
        print("加密: python encrypt_question_bank.py encrypt <输入文件> <输出文件> <密码>")
        print("解密: python encrypt_question_bank.py decrypt <输入文件> <输出文件> <密码>")
        sys.exit(1)
    
    action = sys.argv[1]
    input_file = sys.argv[2]
    output_file = sys.argv[3]
    password = sys.argv[4]
    
    if action == 'encrypt':
        encrypt_file(input_file, output_file, password)
    elif action == 'decrypt':
        decrypt_file(input_file, output_file, password)
    else:
        print("未知操作，请使用 encrypt 或 decrypt")
