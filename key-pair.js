// SPDX-FileCopyrightText: 2026 Mike Coats <i.am@mikecoats.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { generateKeyPair, exportJWK, calculateJwkThumbprint } from "jose";
import { mkdir } from "node:fs/promises";
import { join, resolve } from "node:path";
import { exists, writeJson } from "./utils.js";

const keysDir = resolve("private");
const privateKeyFile = join(keysDir, "private.jwk.json");
const publicKeyFile = join(keysDir, "public.jwk.json");

/**
 * Grab just the public parameters of our keypair.
 * @param {*} jwk
 * @returns
 */
const toPublicJwk = (jwk) => {
  const { kty, crv, x, alg, kid } = jwk;
  return { kty, crv, x, alg, kid };
};

/**
 *
 * @param {*} param0
 * @returns
 */
const generateKeypair = async ({ force }) => {
  // Create our private key directory if it doesn't already exist.
  await mkdir(keysDir, { recursive: true, mode: 0o700 });

  // We're building Data Integrity creds, so ed25519 is the better choice.
  const key_options = {
    name: "ed25519",
    purpose: "Data Integrity (eddsa-rdfc-2022)",
    alg: "EdDSA",
    options: { crv: "Ed25519" },
  };

  // If we're re-running without a force, bail!
  if (!force && (await exists(privateKeyFile))) {
    console.log(
      `${key_options.name}: kept existing key ${privateKeyFile} (for ${key_options.purpose}). Pass --force to replace it.`,
    );
    return;
  }

  // Generate our private key
  const { privateKey } = await generateKeyPair(key_options.alg, {
    ...key_options.options,
    extractable: true,
  });
  // Get it into a format we can work with
  const jwk = { ...(await exportJWK(privateKey)), alg: key_options.alg };
  // Give it an ID so it can be referred to later.
  jwk.kid = await calculateJwkThumbprint(jwk);

  // Save the keypair to disk.
  await writeJson(privateKeyFile, jwk, { mode: 0o600 });
  await writeJson(publicKeyFile, toPublicJwk(jwk), {});
  console.log(
    `${key_options.name}: wrote new key pair to ${keysDir} (for ${key_options.purpose}, kid ${jwk.kid}).`,
  );
};

export { generateKeypair, publicKeyFile };
