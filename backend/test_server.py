#!/usr/bin/env python3
"""Script de test du serveur backend"""

import sys
import time
import subprocess
import requests
import os

def test_backend():
    # Nettoyer la DB
    if os.path.exists('green_database.db'):
        os.remove('green_database.db')
    
    # Lancer le serveur
    print("🚀 Démarrage du serveur...")
    proc = subprocess.Popen(
        [sys.executable, 'main.py'],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True
    )
    
    time.sleep(3)
    
    # Test registration
    print("\n📝 Test d'inscription...")
    try:
        resp = requests.post(
            'http://localhost:8000/auth/register',
            json={
                "prenom": "Alice",
                "nom": "Smith",
                "email": "alice@test.com",
                "password": "password123",
                "statut": "agriculteur"
            },
            timeout=5
        )
        print(f"Status: {resp.status_code}")
        print(f"Response: {resp.text[:300]}")
        
        if resp.status_code == 200:
            data = resp.json()
            token = data.get('access_token')
            print(f"✅ Inscription OK - Token: {token[:30]}...")
            
            # Test login
            print("\n🔐 Test de connexion...")
            resp_login = requests.post(
                'http://localhost:8000/auth/login',
                json={
                    "identifiant": "alice@test.com",
                    "password": "password123"
                },
                timeout=5
            )
            print(f"Login Status: {resp_login.status_code}")
            print(f"Login Response: {resp_login.text[:300]}")
            
            if resp_login.status_code == 200:
                print("✅ Connexion OK!")
            else:
                print("❌ Connexion échouée!")
        else:
            print("❌ Inscription échouée!")
    except Exception as e:
        print(f"❌ Erreur: {e}")
        # Afficher les logs du serveur
        stdout, stderr = proc.communicate(timeout=1)
        if stderr:
            print(f"\nLogs d'erreur:\n{stderr}")
    
    # Arrêter le serveur
    proc.terminate()

if __name__ == '__main__':
    test_backend()
