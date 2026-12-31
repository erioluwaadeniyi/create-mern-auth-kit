#!/usr/bin/env node
import { execSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'fs-extra';
import pc from 'picocolors';
import prompts from 'prompts';

const templatesDir = fileURLToPath(new URL('../templates', import.meta.url));
const APPS = ['backend', 'frontend'];
const SKIP = new Set(['node_modules', 'dist', '.env']);
const NAME_PATTERN = /^[a-z0-9][a-z0-9._-]*$/i;

const HELP = `
Usage: create-mern-auth-kit [project-name] [--no-install]

  --no-install   Copy files without running npm install
  -h, --help     Show this help
`;

function fail(message) {
  console.error(pc.red(`\n✖ ${message}`));
  process.exit(1);
}

async function askName() {
  if (!process.stdin.isTTY) fail('Pass a project name: create-mern-auth-kit my-app');
  const { name } = await prompts(
    {
      type: 'text',
      name: 'name',
      message: 'Project name',
      initial: 'my-mern-app',
      validate: (value) => NAME_PATTERN.test(value.trim()) || 'Use letters, numbers, dots, dashes or underscores',
    },
    { onCancel: () => fail('Cancelled') },
  );
  return name;
}

async function scaffold(root) {
  for (const app of APPS) {
    const target = path.join(root, app);
    const source = path.join(templatesDir, app);
    await fs.copy(source, target, { filter: (file) => !SKIP.has(path.basename(file)) });
    // npm drops .gitignore files from published packages, so templates ship them as _gitignore.
    const gitignoreTemplate = path.join(target, '_gitignore');
    if (await fs.pathExists(gitignoreTemplate)) {
      await fs.move(gitignoreTemplate, path.join(target, '.gitignore'));
    }
    const envExample = path.join(target, '.env.example');
    if (await fs.pathExists(envExample)) {
      await fs.copy(envExample, path.join(target, '.env'));
    }
  }

  const envPath = path.join(root, 'backend', '.env');
  if (await fs.pathExists(envPath)) {
    const contents = await fs.readFile(envPath, 'utf8');
    const jwtSecret = randomBytes(48).toString('hex');
    await fs.writeFile(
      envPath,
      /^JWT_SECRET=.*$/m.test(contents)
        ? contents.replace(/^JWT_SECRET=.*$/m, `JWT_SECRET=${jwtSecret}`)
        : `${contents.trimEnd()}\nJWT_SECRET=${jwtSecret}\n`,
    );
  }
}

function install(root) {
  for (const app of APPS) {
    console.log(pc.cyan(`\nInstalling ${app} dependencies...\n`));
    try {
      execSync('npm install', { cwd: path.join(root, app), stdio: 'inherit' });
    } catch {
      fail(`npm install failed in ${app}/. The files were created; run it there again once the problem is fixed.`);
    }
  }
}

function printNextSteps(name, installed) {
  const step = (app) => [
    `  cd ${name}/${app}`,
    ...(installed ? [] : ['  npm install']),
    '  npm run dev',
  ].join('\n');

  console.log(`
${pc.green(pc.bold('✔ Project created'))}

${pc.bold('1. Add your database')}
  Set ${pc.yellow('MONGO_URI')} in ${pc.cyan(`${name}/backend/.env`)}
  (local MongoDB or a MongoDB Atlas connection string)

${pc.bold('2. Start the API')} (terminal one)
${pc.cyan(step('backend'))}

${pc.bold('3. Start the UI')} (terminal two)
${pc.cyan(step('frontend'))}

Then open ${pc.underline('http://localhost:5173')}
`);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('-h') || args.includes('--help')) return console.log(HELP);

  const unknown = args.find((arg) => arg.startsWith('-') && arg !== '--no-install');
  if (unknown) fail(`Unknown option ${unknown}\n${HELP}`);

  const names = args.filter((arg) => !arg.startsWith('-'));
  if (names.length > 1) fail('Pass only one project name');

  const name = (names[0] ?? (await askName())).trim();
  if (!NAME_PATTERN.test(name)) fail('Project name may use letters, numbers, dots, dashes and underscores');

  const root = path.resolve(process.cwd(), name);
  if (await fs.pathExists(root)) {
    const stats = await fs.stat(root);
    if (!stats.isDirectory() || (await fs.readdir(root)).length > 0) fail(`${name} already exists and is not empty`);
  }

  await scaffold(root);
  const shouldInstall = !args.includes('--no-install');
  if (shouldInstall) install(root);
  printNextSteps(name, shouldInstall);
}

main().catch((error) => fail(error.message));
