#!/usr/bin/env node
/**
 * @file verifier-poste.mjs
 * @description Vérifie le poste de travail pour Hanami Sushi (outils, réglages système,
 *              fichiers du projet, ports), sous Windows, Linux et macOS.
 *              Chaque problème est suivi de la commande qui le corrige.
 *              Usage, à la racine du projet :
 *                node scripts/verifier-poste.mjs          (poste et projet)
 *                node scripts/verifier-poste.mjs --api    (+ API et site Angular démarrés)
 * @author Adam Foued Balbali
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createConnection } from 'node:net';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const WINDOWS = process.platform === 'win32';
const LINUX = process.platform === 'linux';
const AVEC_API = process.argv.includes('--api');

const couleur = (code) => (texte) => (process.stdout.isTTY ? `\x1b[${code}m${texte}\x1b[0m` : texte);
const vert = couleur(32), rouge = couleur(31), jaune = couleur(33), gras = couleur(1), gris = couleur(90);

let erreurs = 0, avertissements = 0;
const ok = (msg) => console.log(`  ${vert('✔')} ${msg}`);
const ko = (msg, correctif) => { erreurs++; console.log(`  ${rouge('✘')} ${msg}`); if (correctif) console.log(`      ${gris('→')} ${correctif}`); };
const attention = (msg, conseil) => { avertissements++; console.log(`  ${jaune('!')} ${msg}`); if (conseil) console.log(`      ${gris('→')} ${conseil}`); };
const titre = (texte) => console.log(`\n${gras(texte)}`);

/** Exécute une commande et renvoie sa sortie (null si elle échoue). */
function lancer(commande) {
  const r = spawnSync(commande, { shell: true, encoding: 'utf8', cwd: RACINE, timeout: 20000 });
  if (r.status !== 0) return null;
  return (r.stdout || '').trim();
}

/** Compare deux versions « a.b.c » ; renvoie true si v >= min. */
function auMoins(v, min) {
  const a = v.split('.').map(Number), b = min.split('.').map(Number);
  for (let i = 0; i < 3; i++) { if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0); }
  return true;
}

/** Lit un fichier .env en objet clé → valeur. */
function lireEnv(chemin) {
  const env = {};
  for (const ligne of readFileSync(chemin, 'utf8').split(/\r?\n/)) {
    const m = ligne.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  return env;
}

/** Indique si un port local est occupé. */
function portOccupe(port) {
  return new Promise((ok) => {
    const s = createConnection({ port, host: '127.0.0.1' });
    s.setTimeout(1500);
    s.once('connect', () => { s.destroy(); ok(true); });
    s.once('timeout', () => { s.destroy(); ok(false); });
    s.once('error', () => ok(false));
  });
}

/** Code HTTP renvoyé par une adresse (null si injoignable). */
async function codeHttp(url) {
  try { const r = await fetch(url, { signal: AbortSignal.timeout(5000) }); return r.status; }
  catch { return null; }
}

console.log(gras('🍣 Hanami Sushi — vérification du poste'));
console.log(gris(`   ${process.platform} · ${RACINE}`));

// ------------------------------------------------------------------ Outils
titre('Outils');
const vNode = process.versions.node;
const majeure = Number(vNode.split('.')[0]);
if (majeure === 24) ok(`Node.js ${vNode}`);
else if (majeure > 24) attention(`Node.js ${vNode} : le projet est prévu pour Node.js 24`, 'Installez Node.js 24 (nodejs.org › v24, ou fnm install 24)');
else ko(`Node.js ${vNode} : version trop ancienne`, 'Installez Node.js 24 (nodejs.org › v24, ou fnm install 24)');

const vNpm = lancer('npm --version');
vNpm ? ok(`npm ${vNpm}`) : ko('npm introuvable', WINDOWS ? 'Set-ExecutionPolicy -Scope CurrentUser RemoteSigned, puis rouvrez le terminal' : 'Réinstallez Node.js 24');

const vGit = lancer('git --version');
vGit ? ok(vGit) : ko('Git introuvable', WINDOWS ? 'winget install Git.Git, puis rouvrez le terminal' : 'sudo apt install -y git');

const vDocker = lancer('docker --version');
if (!vDocker) {
  ko('Docker introuvable', WINDOWS ? 'winget install Docker.DockerDesktop' : 'curl -fsSL https://get.docker.com | sudo sh');
} else {
  ok(vDocker);
  const vCompose = (lancer('docker compose version --short') || '').replace(/^v/, '');
  if (!vCompose) ko('Docker Compose v2 introuvable', 'Installez Docker depuis le site officiel (étape 1)');
  else if (auMoins(vCompose, '2.24.4')) ok(`Docker Compose ${vCompose}`);
  else ko(`Docker Compose ${vCompose} : 2.24.4 ou plus requis`, 'Mettez Docker à jour (étape 1)');

  if (lancer('docker info --format "{{.ServerVersion}}"')) ok('Moteur Docker démarré');
  else if (WINDOWS) ko('Moteur Docker arrêté', 'Lancez Docker Desktop et attendez « Engine running »');
  else ko('Moteur Docker injoignable', 'sudo systemctl start docker ; si « permission denied » : sudo usermod -aG docker $USER, puis rouvrez la session');
}

const vNg = lancer('ng version --skip-git 2>&1') ?? lancer('npx --no-install ng version 2>&1');
const mNg = vNg && vNg.match(/Angular CLI\s*:\s*([\d.]+)/i);
if (mNg) ok(`Angular CLI ${mNg[1]}`);
else attention('CLI Angular globale introuvable (facultatif : npm start suffit)', 'npm install -g @angular/cli@22');

// ---------------------------------------------------------------- Système
titre('Système');
if (WINDOWS) {
  const politique = lancer('powershell -NoProfile -Command "Get-ExecutionPolicy"');
  if (politique && /Restricted|AllSigned/i.test(politique)) ko(`Stratégie PowerShell : ${politique} (npm et ng seront refusés)`, 'Set-ExecutionPolicy -Scope CurrentUser RemoteSigned');
  else ok(`Stratégie PowerShell : ${politique ?? 'inconnue'}`);
  if (/onedrive/i.test(RACINE)) attention('Le projet est dans OneDrive : npm install peut échouer (EPERM, EBUSY)', 'Déplacez le projet dans C:\\dev\\hanami-sushi');
  else ok('Projet hors OneDrive');
}
if (LINUX) {
  try {
    const n = Number(readFileSync('/proc/sys/fs/inotify/max_user_watches', 'utf8'));
    if (n >= 524288) ok(`Surveillance de fichiers : ${n}`);
    else attention(`Surveillance de fichiers limitée à ${n} (risque d'erreur ENOSPC)`, 'echo fs.inotify.max_user_watches=524288 | sudo tee /etc/sysctl.d/99-hanami.conf && sudo sysctl --system');
  } catch { /* non disponible */ }
}
if (/\s/.test(RACINE) || /[^\x00-\x7F]/.test(RACINE)) attention('Le chemin du projet contient un espace ou un accent', WINDOWS ? 'Préférez C:\\dev\\hanami-sushi' : 'Préférez ~/dev/hanami-sushi');
else ok('Chemin du projet sans espace ni accent');

// ---------------------------------------------------------------- Projet
titre('Projet');
for (const f of ['docker-compose.yml', 'docker-compose.dev.yml', 'backend/package.json', 'frontend/package.json', 'database']) {
  if (!existsSync(join(RACINE, f))) ko(`${f} absent`, 'Lancez le script depuis la racine du projet décompressé');
}
if (!existsSync(join(RACINE, 'backend/package.json'))) {
  console.log(rouge('\nCe dossier ne semble pas être le projet Hanami Sushi.'));
  process.exit(1);
}
ok('Fichiers du projet présents');

let envRacine = null, envApi = null;
if (existsSync(join(RACINE, '.env'))) { envRacine = lireEnv(join(RACINE, '.env')); ok('.env présent à la racine'); }
else ko('.env absent à la racine', 'cp .env.example .env');
if (existsSync(join(RACINE, 'backend/.env'))) { envApi = lireEnv(join(RACINE, 'backend/.env')); ok('backend/.env présent'); }
else ko('backend/.env absent', 'cp backend/.env.example backend/.env');

if (envApi) {
  const secret = envApi.JWT_SECRET || '';
  if (secret.length >= 32) ok(`JWT_SECRET défini (${secret.length} caractères)`);
  else ko('JWT_SECRET absent ou trop court (32 caractères minimum)', `node -e "console.log(require('crypto').randomBytes(48).toString('base64'))"  puis collez le résultat dans backend/.env`);
  if (envRacine && envApi.DATABASE_URL) {
    const mdp = (envApi.DATABASE_URL.match(/^postgres(?:ql)?:\/\/[^:]+:([^@]*)@/) || [])[1];
    if (mdp !== undefined && envRacine.DB_PASSWORD !== undefined && decodeURIComponent(mdp) !== envRacine.DB_PASSWORD)
      ko('DB_PASSWORD (.env) différent du mot de passe de DATABASE_URL (backend/.env)', 'Mettez DB_PASSWORD=hanami des deux côtés, puis docker compose down -v et redémarrez la base');
    else ok('Mot de passe de la base identique dans les deux .env');
  }
}

for (const dossier of ['backend', 'frontend']) {
  if (existsSync(join(RACINE, dossier, 'node_modules'))) ok(`Dépendances installées dans ${dossier}`);
  else attention(`Dépendances absentes dans ${dossier}`, `cd ${dossier} ; npm install`);
}

// ---------------------------------------------------------------- Ports et services
titre('Ports et services');
// Un PostgreSQL installé sur le poste peut écouter sur 5432 en même temps que Docker
// (par exemple sur ::1) et intercepter les connexions de l'API vers « localhost ».
const pgLocal = WINDOWS
  ? lancer('powershell -NoProfile -Command "Get-Service postgresql* | Where-Object Status -eq Running | ForEach-Object Name"')
  : LINUX ? (lancer('systemctl is-active postgresql') === 'active' ? 'postgresql' : null) : null;
if (pgLocal) {
  for (const nom of pgLocal.split(/\r?\n/).filter(Boolean)) {
    ko(`Service PostgreSQL local « ${nom} » démarré : il intercepte les connexions sur 5432`,
      WINDOWS ? `PowerShell administrateur : Stop-Service ${nom} ; Set-Service ${nom} -StartupType Manual`
              : `sudo systemctl stop ${nom} && sudo systemctl disable ${nom}`);
  }
}
if (await portOccupe(5432)) {
  const conteneur = vDocker ? lancer('docker compose ps --status running -q db') : null;
  conteneur ? ok('PostgreSQL (Docker) écoute sur 5432') : attention('Le port 5432 est occupé, mais pas par le conteneur db', WINDOWS ? 'Arrêtez le service PostgreSQL local : Stop-Service postgresql-x64-17 (PowerShell administrateur)' : 'sudo systemctl stop postgresql');
} else {
  attention('Base PostgreSQL non démarrée (port 5432 libre)', 'docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d db');
}

if (AVEC_API) {
  const api = await codeHttp('http://localhost:3000/api/health');
  api === 200 ? ok('API répond 200') : ko(`API injoignable sur http://localhost:3000/api/health${api ? ` (code ${api})` : ''}`, 'cd backend ; npm run dev');
  const site = await codeHttp('http://localhost:4200/');
  site === 200 ? ok('Site Angular répond 200') : ko(`Site Angular injoignable sur http://localhost:4200${site ? ` (code ${site})` : ''}`, 'cd frontend ; npm start');
} else {
  for (const [port, nom] of [[3000, 'API'], [4200, 'Site Angular']]) {
    (await portOccupe(port)) ? console.log(`  ${gris('·')} Port ${port} occupé (${nom} déjà lancée ?)`) : console.log(`  ${gris('·')} Port ${port} libre pour ${nom}`);
  }
  console.log(gris('    Avec l\'API et le site démarrés : node scripts/verifier-poste.mjs --api'));
}

// ---------------------------------------------------------------- Bilan
console.log('');
if (erreurs === 0) console.log(vert(gras(`Poste prêt${avertissements ? ` (${avertissements} avertissement${avertissements > 1 ? 's' : ''})` : ''}.`)));
else console.log(rouge(gras(`${erreurs} problème${erreurs > 1 ? 's' : ''} à corriger`)) + (avertissements ? jaune(`, ${avertissements} avertissement${avertissements > 1 ? 's' : ''}`) : '') + '.');
process.exit(erreurs ? 1 : 0);
