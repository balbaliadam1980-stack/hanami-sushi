# Signaler une erreur ou poser une question

Merci de lire « Angular 22 par la pratique » et d'utiliser ce code !

## Erreur dans le livre ou dans le code

Ouvrez un ticket avec le modèle **Erratum** :
<https://github.com/balbaliadam1980-stack/hanami-sushi/issues/new?template=erratum.yml>

Indiquez si possible le chapitre, la page (ou l'emplacement Kindle), ce qui est écrit et ce que vous attendiez. Les corrections validées sont listées dans [ERRATA.md](ERRATA.md).

## Le projet ne démarre pas chez moi

1. Lancez `node scripts/verifier-poste.mjs` à la racine du projet : il vérifie les versions de Node.js, de PostgreSQL et d'Angular CLI.
2. Relisez la section « Démarrage rapide » du [README](README.md).
3. Si le problème persiste, ouvrez un ticket avec le modèle **Question de lecteur** et collez le message d'erreur complet, votre système (Windows, macOS, Linux) et la sortie de `node -v`.

## Propositions de modifications

Les *pull requests* sont les bienvenues pour corriger un bogue ou une coquille. Le projet suit volontairement le déroulé du livre : les nouvelles fonctionnalités qui s'en écartent ne seront pas intégrées, mais vous pouvez bien sûr les développer dans votre propre copie (*fork*).
