# Variables d'environnement requises

## Configuration de l'application
- `NODE_ENV`: Environnement d'exécution (development, staging, production)
- `PORT`: Port d'écoute de l'application (défaut: 5000)
- `BASE_PATH`: Préfixe des routes API (défaut: /api)

## Configuration de la base de données MongoDB
- `MONGODB_URI`: URI de connexion MongoDB (défaut: mongodb://localhost:27017/prochezmoi)

## Configuration JWT
- `JWT_SECRET`: Clé secrète pour signer les tokens JWT
- `JWT_EXPIRES_IN`: Durée de validité des tokens (défaut: 24h)
- `JWT_REFRESH_EXPIRES_IN`: Durée de validité des refresh tokens (défaut: 7d)

## Configuration Bcrypt
- `BCRYPT_SALT_ROUNDS`: Nombre de rounds pour le hachage des mots de passe (défaut: 10)

## Configuration OTP
- `OTP_EXPIRES_IN`: Durée de validité des codes OTP en secondes (défaut: 300)
- `OTP_LENGTH`: Longueur des codes OTP (défaut: 6)

## Configuration CORS
- `CORS_ORIGIN`: Origines autorisées pour CORS (défaut: *)

## Configuration Swagger
- `SWAGGER_PATH`: Chemin d'accès à la documentation Swagger (défaut: /api)

