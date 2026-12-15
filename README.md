# Projet Messagerie instantanée (Yoann)

## I) Structure du projet

Après avoir dé-zipper le projet vous vous trouverez à la racine, dans laquelle on a :

```txt
.
├── .venv/               # Environnement virtuel Python utilisé
├── src/                 # Répertoire source du projet
│   ├── backend/         # Code côté serveur (FastAPI + MySQL)
│   ├── frontend/        # Code côté client (React + TypeScript)
│   └── .env             # Variables d'environnement du projet
├── .gitignore
├── .python-version      # Version de Python utilisée (3.12)
├── pyproject.toml       # Configuration du projet et des dépendances
├── README.md            # Documentation et guide de lancement
├── requirements.txt     # Liste des librairies Python à installer
└── uv.lock              # Fichier de verrouillage des dépendances (uv)
```

## II) Prérequis

- **Python 3.12** (voir .python-version)

- **Serveur MySQL actif et accessible avec les identifiants renseignés dans** `src/.env`

- **Node.js 18+ et npm** (pour le client frontend React + TypeScript)

## III) Installation et lancement du Backend (FastAPI)

### 1. Activer l'environnement virtuel Python

Depuis la racine du projet :

- Sous Linux / macOS :
```sh
source .venv/bin/activate
```

- Sous Windows (PowerShell) :

```sh
.\.venv\Scripts\Activate
```

*(Si l'environnement virtuel `.venv` doit être recréé, exécutez `python3.12 -m venv .venv` puis activez-le).*

### 2. Installer les dépendances Python

Depuis la racine du projet (avec l'environnement activé) :

```sh
pip install -r requirements.txt
```
*(Ou via `uv sync` si vous utilisez le gestionnaire `uv`).*

### 3. Vérifier la configuration (src/.env)

Assurez-vous que le fichier src/.env contient bien les variables de connexion à votre base MySQL ainsi que la clé secrète JWT (`SECRET_KEY`, `ALGORITHM`, `ACCESS_TOKEN_EXPIRE_MINUTES`).

### 4. Démarrer le serveur FastAPI

```sh
cd src/backend
src/backend> fastapi dev
```

## IV) Installation et lancement du Frontend (React + TS)

### 1. Ouvrez un second terminal et placez-vous dans src/frontend :
```sh
cd src/frontend
```

### 2. Installez les dépendances Node.js :
```sh
npm install
```

### 3. Lancez l'application cliente en mode développement (avec --host pour autoriser l'accès depuis un second appareil sur le même réseau Wi-Fi) :
```sh
src/frontend> npm run dev -- --host
```

L'interface est accessible sur http://localhost:5173 (et via l'adresse IP locale affichée dans le terminal pour un appareil mobile).