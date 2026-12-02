#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Mike Coats <i.am@mikecoats.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { exit } from "node:process";
import { Command, Option } from "commander";
import { generateKeypair } from "./key-pair.js";
import { generateIssuer } from "./issuer.js";
import { generateAchievement } from "./achievement.js";
import { generateCredential } from "./credential.js";

const program = new Command()
  .name("stinking")
  .description("Issuing OpenBadges for fun, and well...")
  .showHelpAfterError();

const domain = new Option(
  "--domain <host>",
  "host the site is served from, e.g. badges.example.com",
).makeOptionMandatory();

const force = new Option("--force", "replace existing");

program
  .command("generate-keypair")
  .description("create an ed25519 key (data integrity) as a jwk pair")
  .addOption(force)
  .action(generateKeypair);

program
  .command("generate-issuer")
  .description("create a controlled identifier / profile")
  .addOption(force)
  .addOption(domain)
  .action(generateIssuer);

program
  .command("generate-achievement")
  .description("TODO")
  .addOption(force)
  .addOption(domain)
  .action(generateAchievement);

program
  .command("generate-credential")
  .description("TODO")
  .addOption(force)
  .addOption(domain)
  .addOption(
    new Option(
      "--email <email>",
      "email address for the credential subject e.g. alice@example.com",
    ).makeOptionMandatory(),
  )
  .action(generateCredential);

program.parseAsync().catch((err) => {
  console.error(`Error: ${err.message}`);
  exit(1);
});
