<!--
SPDX-FileCopyrightText: 2026 Mike Coats <i.am@mikecoats.com>
SPDX-License-Identifier: AGPL-3.0-or-later
-->

# Stinking

> Issuing OpenBadges for fun, and well...

`stinking` is a step-by-step tool to issue Verifiable Credential / Open Badges 3.0 compatible digital credentials.

## Commands

| npx stinky `...`       | does                                                  |
| ---------------------- | ----------------------------------------------------- |
| `generate-keypair`     | Creates an Ed25519 key (Data Integrity) as a JWK pair |
| `generate-issuer`      | Creates a Controlled Identifier / Profile             |
| `generate-achievement` | Creates an Achievement                                |
| `generate-credential`  | Creates a VerifiableCredential / OpenBadgeCredential|
