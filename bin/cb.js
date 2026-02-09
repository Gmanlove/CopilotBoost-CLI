#!/usr/bin/env node

const { Command } = require("commander");
const program = new Command();

program
  .name("cb")
  .description("CopilotBoost CLI – AI-powered dev assistant")
  .version("1.0.0");

program
  .command("generate <type> <name>")
  .description("Generate backend boilerplate using Copilot CLI")
  .action(require("../commands/generate"));

program
  .command("explain <file>")
  .description("Explain errors or logs using Copilot CLI")
  .action(require("../commands/explain"));

program
  .command("fix <file>")
  .description("Suggest fixes for a code file")
  .action(require("../commands/fix"));

program
  .command("env-check <file>")
  .description("Validate environment variables")
  .action(require("../commands/env-check"));

program.parse();
