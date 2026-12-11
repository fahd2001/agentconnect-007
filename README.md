# AgentConnect 007 — App mobile d'authentification sécurisée

Application multiplateforme (Android / iOS) qui authentifie un utilisateur auprès d'une API distante protégée, conserve sa session et gère proprement l'expiration du jeton.

![NativeScript](https://img.shields.io/badge/NativeScript-9-65ADF1?logo=nativescript&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

> Projet individuel — cours de programmation mobile multiplateforme, hiver 2026.

**[▶ Essayer la simulation web](https://fahd2001.github.io/agentconnect-007/)** · les écrans de l'app recréés dans le navigateur, API simulée (`demo/index.html`)

## Fonctionnalités

- Connexion par identifiant et mot de passe
- Écran connecté qui affiche le profil et un code personnel (endpoint `/me`)
- Gestion des erreurs : identifiants incorrects, jeton invalide ou expiré
- Session conservée après fermeture de l'application

## Architecture

```
app/
├── login/         vue XML + view-model (MVVM)
├── connected/     écran connecté
└── services/
    └── api.ts     client HTTP centralisé
```

- **MVVM** : chaque écran sépare la vue XML de sa logique (view-model)
- **Client API centralisé** : l'en-tête `Authorization: Bearer <jeton>` est ajouté automatiquement à chaque requête
- **Persistance** : le jeton est stocké avec `ApplicationSettings`
- **Expiration** : une réponse 401 efface le jeton et ramène à l'écran de connexion

![Structure du projet](captures/structure-du-projet.png)

## Lancer le projet

Prérequis : Node.js, [NativeScript CLI](https://docs.nativescript.org/setup/), Android Studio ou Xcode.

```bash
npm install
ns run android     # ou : ns run ios
```

Le dossier `scripts/` contient des aides pour configurer l'environnement Android sous Windows.
