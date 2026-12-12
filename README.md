# AgentConnect 007 — App mobile d'authentification sécurisée

Application multiplateforme (Android / iOS) qui authentifie un utilisateur auprès d'une API distante protégée, conserve sa session et gère proprement l'expiration du jeton.

[![CI](https://github.com/fahd2001/agentconnect-007/actions/workflows/ci.yml/badge.svg)](https://github.com/fahd2001/agentconnect-007/actions/workflows/ci.yml)
![NativeScript](https://img.shields.io/badge/NativeScript-9-65ADF1?logo=nativescript&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

> Projet individuel — cours de programmation mobile multiplateforme, hiver 2026.

**[▶ Essayer la simulation web](https://fahd2001.github.io/agentconnect-007/)** · les écrans de l'app recréés dans le navigateur, API simulée (`demo/index.html`)

## Fonctionnalités

- Connexion par DA (7 chiffres, vérifié avant l'envoi) et mot de passe
- Écran connecté qui affiche le profil et un code personnel (endpoint `/me`), avec un bouton pour actualiser
- Session conservée après fermeture de l'application, vérifiée une seule fois au lancement
- Messages clairs pour chaque situation : identifiants incorrects, session expirée, réseau absent, serveur lent ou en panne

## Architecture

```
app/
├── login/         vue XML + view-model (MVVM)
├── connected/     écran connecté
└── services/
    ├── api.ts     client HTTP centralisé (jeton, délai maximal, 401)
    └── rules.ts   validation et messages d'erreur, sans dépendance à NativeScript
tests/
└── rules.test.ts  tests Vitest
```

- **MVVM** : chaque écran sépare la vue XML de sa logique (view-model)
- **Client API centralisé** : l'en-tête `Authorization: Bearer <jeton>` est ajouté automatiquement à chaque requête
- **Persistance** : le jeton est stocké avec `ApplicationSettings`
- **Expiration** : une réponse 401 efface le jeton et ramène à l'écran de connexion avec le message « Session expirée »

## Améliorations après le cours

En relisant le projet, j'ai corrigé plusieurs problèmes :

- **Le message « Session expirée » ne s'affichait jamais** après un 401 sur l'écran connecté : le code lisait
  `args.context`, alors que NativeScript transmet le contexte dans `page.navigationContext`.
- **Double appui** : le bouton était actif pendant la requête et pouvait envoyer deux connexions ; il est maintenant
  désactivé, avec un indicateur de chargement.
- **Délai maximal de 10 secondes** (`AbortController`) : sans lui, l'application attendait indéfiniment un serveur muet.
- **Messages d'erreur** : l'utilisateur voyait le texte brut renvoyé par le serveur ; chaque situation a maintenant un
  message clair (`rules.ts`).
- **Un seul appel à `/me` au lancement** : le profil vérifié est transmis à l'écran connecté au lieu d'être redemandé.
- Fichiers inutilisés du modèle NativeScript supprimés.
- **Tests et intégration continue** : tests Vitest des règles et vérification des types TypeScript avec les types
  NativeScript, à chaque `push`.

La simulation web suit les mêmes règles et permet de couper le réseau ou d'expirer le jeton pour voir chaque cas.

Ces améliorations ont été faites avec l'assistance de l'IA (Claude, d'Anthropic).

![Structure du projet](captures/structure-du-projet.png)

## Lancer le projet

Prérequis : Node.js, [NativeScript CLI](https://docs.nativescript.org/setup/), Android Studio ou Xcode.

```bash
npm install
ns run android     # ou : ns run ios
```

Le dossier `scripts/` contient des aides pour configurer l'environnement Android sous Windows.
