import fs from 'node:fs';
import path from 'node:path';
import {
  AGENTS_DIR,
  COMMANDS_DIR,
  PI_PROMPTS_DIR,
  PI_SKILLS_DIR,
  SKILLS_DIR,
} from './templates.js';

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyFile(src, dest) {
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
}

function copyDirRecursive(src, dest) {
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirRecursive(from, to);
    else if (entry.isFile()) copyFile(from, to);
  }
}

function listCommandFiles() {
  return fs
    .readdirSync(COMMANDS_DIR)
    .filter((name) => name.endsWith('.md'))
    .sort();
}

function listSkillDirs(skillsDir) {
  return fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function listAgentFiles() {
  if (!fs.existsSync(AGENTS_DIR)) return [];
  return fs
    .readdirSync(AGENTS_DIR)
    .filter((name) => name.endsWith('.md'))
    .sort();
}

function listPiPromptFiles() {
  return fs
    .readdirSync(PI_PROMPTS_DIR)
    .filter((name) => name.endsWith('.md'))
    .sort();
}

// ---------------------------------------------------------------------------
// Instalación para opencode
// ---------------------------------------------------------------------------

function installCommands(targetDir) {
  const dest = path.join(targetDir, '.opencode', 'commands');
  ensureDir(dest);
  const files = listCommandFiles();
  for (const name of files) {
    copyFile(path.join(COMMANDS_DIR, name), path.join(dest, name));
  }
  return files.length;
}

function installSkills(targetDir) {
  const destRoot = path.join(targetDir, '.opencode', 'skills');
  ensureDir(destRoot);
  const dirs = listSkillDirs(SKILLS_DIR);
  let count = 0;
  for (const name of dirs) {
    const src = path.join(SKILLS_DIR, name);
    if (!fs.existsSync(path.join(src, 'SKILL.md'))) continue;
    copyDirRecursive(src, path.join(destRoot, name));
    count += 1;
  }
  return count;
}

function installAgents(targetDir) {
  const dest = path.join(targetDir, '.opencode', 'agents');
  const files = listAgentFiles();
  if (!files.length) return 0;
  ensureDir(dest);
  for (const name of files) {
    copyFile(path.join(AGENTS_DIR, name), path.join(dest, name));
  }
  return files.length;
}

// ---------------------------------------------------------------------------
// Instalación para Pi
// ---------------------------------------------------------------------------

function installPiSkills(targetDir) {
  const destRoot = path.join(targetDir, '.agents', 'skills');
  ensureDir(destRoot);
  const dirs = listSkillDirs(PI_SKILLS_DIR);
  let count = 0;
  for (const name of dirs) {
    const src = path.join(PI_SKILLS_DIR, name);
    if (!fs.existsSync(path.join(src, 'SKILL.md'))) continue;
    copyDirRecursive(src, path.join(destRoot, name));
    count += 1;
  }
  return count;
}

function installPiPrompts(targetDir) {
  const dest = path.join(targetDir, '.pi', 'prompts');
  ensureDir(dest);
  const files = listPiPromptFiles();
  for (const name of files) {
    copyFile(path.join(PI_PROMPTS_DIR, name), path.join(dest, name));
  }
  return files.length;
}

// ---------------------------------------------------------------------------
// Utilidades compartidas
// ---------------------------------------------------------------------------

function hasLegacyBacklogDir(targetDir) {
  if (!fs.existsSync(targetDir)) return false;
  const entries = fs.readdirSync(targetDir);
  return entries.includes('Backlog') && !entries.includes('backlog');
}

function printHeader(targetDir, agent = 'opencode') {
  console.log('');
  console.log('  Spec-Driven Agility (SDA)');
  console.log(`  Proyecto: ${targetDir}`);
  console.log(`  Agente: ${agent === 'pi' ? 'pi' : 'opencode'}`);
  console.log('');
}

function printLegacyBacklogNotice(targetDir) {
  if (hasLegacyBacklogDir(targetDir)) {
    console.log(
      '  ! Detecté Backlog/ de una versión anterior: renómbrala a backlog/ para que los skills la encuentren.',
    );
  }
}

export function runInit(targetDir) {
  printHeader(targetDir, 'opencode');

  const commands = installCommands(targetDir);
  const skills = installSkills(targetDir);
  const agents = installAgents(targetDir);

  console.log(`  ✔ ${commands} comandos en .opencode/commands/`);
  console.log(`  ✔ ${skills} skills en .opencode/skills/`);
  if (agents) {
    console.log(
      `  ✔ ${agents} subagente${agents === 1 ? '' : 's'} en .opencode/agents/`,
    );
  }
  console.log('  • backlog/ la crea /sda-sprint · specs/ la crea /sda-end');
  printLegacyBacklogNotice(targetDir);
  console.log('');
  console.log('  Siguiente paso: en opencode, ejecuta /sda-sprint.');
  console.log('  (La estrategia de tests la defines o heredas ahí.)');
  console.log('');
}

export function runInitPi(targetDir) {
  printHeader(targetDir, 'pi');

  const skills = installPiSkills(targetDir);
  const prompts = installPiPrompts(targetDir);

  console.log(`  ✔ ${skills} skills en .agents/skills/`);
  console.log(`  ✔ ${prompts} comandos en .pi/prompts/`);
  console.log('  • backlog/ la crea /sda-sprint · specs/ la crea /sda-end');
  printLegacyBacklogNotice(targetDir);
  console.log('');
  console.log('  Siguiente paso: en pi, ejecuta /sda-sprint.');
  console.log('  (La estrategia de tests la defines o heredas ahí.)');
  console.log('');
}

function isPiInstalled(targetDir) {
  return (
    fs.existsSync(path.join(targetDir, '.agents', 'skills')) ||
    fs.existsSync(path.join(targetDir, '.pi', 'prompts'))
  );
}

export function runUpdate(targetDir) {
  const agents = [];
  if (fs.existsSync(path.join(targetDir, '.opencode', 'commands'))) {
    agents.push('opencode');
  }
  if (isPiInstalled(targetDir)) {
    agents.push('pi');
  }
  if (!agents.length) agents.push('opencode');

  for (const agent of agents) {
    printHeader(targetDir, agent);

    if (agent === 'opencode') {
      const commands = installCommands(targetDir);
      const skills = installSkills(targetDir);
      const subagents = installAgents(targetDir);

      console.log(`  ✔ ${commands} comandos re-sincronizados`);
      console.log(`  ✔ ${skills} skills re-sincronizadas`);
      if (subagents) {
        console.log(
          `  ✔ ${subagents} subagente${subagents === 1 ? '' : 's'} re-sincronizado${subagents === 1 ? '' : 's'}`,
        );
      }
    } else {
      const skills = installPiSkills(targetDir);
      const prompts = installPiPrompts(targetDir);

      console.log(`  ✔ ${skills} skills re-sincronizadas en .agents/skills/`);
      console.log(`  ✔ ${prompts} comandos re-sincronizados en .pi/prompts/`);
    }

    console.log('  • backlog/ y specs/ no se tocaron');
    console.log('');
  }
}
