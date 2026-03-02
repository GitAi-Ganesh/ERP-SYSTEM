import os
import re

files_to_fix = [
    r"app\services\enquiry_service.py",
    r"app\services\auth_service.py",
    r"app\routers\auth.py",
    r"app\models\user.py",
    r"app\models\project.py",
    r"app\models\payment.py",
    r"app\models\enquiry.py",
    r"app\main.py",
    r"app\database.py"
]

patterns = [
    (r'^(from|import)\s+(models|schemas|routers|services|database|config)', r'\1 app.\2'),
]

for file_path in files_to_fix:
    full_path = os.path.join(r"C:\Users\Ganesh Raju Salunke\Documents\Saas_website\backend", file_path)
    if os.path.exists(full_path):
        with open(full_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        for pattern, replacement in patterns:
            content = re.sub(pattern, replacement, content, flags=re.MULTILINE)
            
        with open(full_path, 'w', encoding='utf-8') as f:
            f.write(content)

print("Imports fixed again.")
