import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { PACKAGE_ROOT } from './templates.js';
import { runInit, runInitPi, runUpdate } from './installer.js';
import { playIntro } from './animation.js';

function readVersion() {
  const pkg = JSON.parse(fs.readFileSync(path.join(PACKAGE_ROOT, 'package.json'), 'utf8'));
  return pkg.version;
}

function printHelp() {
  console.log(`
Spec-Driven Agility (SDA) — v${readVersion()}

Uso:
  sda <comando> [ruta]

Comandos:
  init [ruta]     Instala los comandos /sda-* y las skills. No crea backlog/ ni
                  specs/: eso lo hacen /sda-sprint y /sda-end. Por defecto usa
                  el directorio actual. Tras la intro pregunta si instalar para
                  opencode o para pi. Flags: --no-animation (omite la intro),
                  --opencode, --pi (eligen agente sin preguntar).
  update [ruta]   Re-sincroniza comandos, skills y subagente (opencode) y/o las
                  skills y prompts de pi, según lo que ya esté instalado. No
                  toca config ni datos.
  version         Muestra la versión instalada.
  help            Muestra esta ayuda.

Ejemplos:
  sda init
  sda init ./mi-proyecto
  sda update
`);
}

/** Pregunta para qué agente instalar; en modo no interactivo elige opencode. */
function askAgent() {
  return new Promise((resolve) => {
    if (!process.stdin.isTTY) {
      console.log('  Modo no interactivo: instalando para opencode.');
      resolve('opencode');
      return;
    }

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    console.log('');
    console.log('  ¿Para qué agente instalo SDA?');
    console.log('  1. opencode  →  .opencode/commands + .opencode/skills + .opencode/agents');
    console.log('  2. pi        →  .agents/skills + .pi/prompts');
    rl.question('  Elegí 1 o 2 (Enter = opencode): ', (answer) => {
      rl.close();
      const value = answer.trim().toLowerCase();
      resolve(value === '2' || value === 'pi' ? 'pi' : 'opencode');
    });
  });
}

export async function main(argv = process.argv.slice(2)) {
  const [command, ...rest] = argv;
  const flag = rest.find((arg) => !arg.startsWith('-'));
  const target = path.resolve(flag || '.');

  switch (command) {
    case undefined:
    case '-h':
    case '--help':
    case 'help':
      printHelp();
      return;
    case '-V':
    case '--version':
    case 'version':
      console.log(readVersion());
      return;
    case 'init': {
      await playIntro({ enabled: !rest.includes('--no-animation') });
      const forcePi = rest.includes('--pi');
      const forceOpencode = rest.includes('--opencode');
      const agent = forcePi ? 'pi' : forceOpencode ? 'opencode' : await askAgent();
      if (agent === 'pi') {
        runInitPi(target);
      } else {
        runInit(target);
      }
      return;
    }
    case 'update':
      runUpdate(target);
      return;
    default:
      console.error(`Comando desconocido: ${command}`);
      printHelp();
      process.exitCode = 1;
  }
}
