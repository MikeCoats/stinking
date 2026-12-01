#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Mike Coats <i.am@mikecoats.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { Command, Option } from "commander";
import { generateKeypair } from "./key-pair.js";

const program = new Command()
  .name("stinking")
  .description("Issuing OpenBadges for fun, and well...")
  .showHelpAfterError();

program
  .command("generate-keypair")
  .description(
    "create an Ed25519 key (Data Integrity) as a JWK pair; keeps existing key files unless --force",
  )
  .addOption(
    new Option(
      "--keys <dir>",
      "private key directory; keep it secret, keep it safe",
    ).default("keys"),
  )
  .option("--force", "replace existing keys with new ones")
  .action(generateKeypair);

program.parseAsync().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});
