// SPDX-FileCopyrightText: 2026 Mike Coats <i.am@mikecoats.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { generateKeyPair, exportJWK, calculateJwkThumbprint } from "jose";
import { mkdir, writeFile, access } from "node:fs/promises";
import { join, resolve } from "node:path";

/**
 * Check if a file exists.
 * @param {*} p
 * @returns
 */
const exists = async (p) => {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
};

/**
 * Write JSON, formatted, to a file.
 * @param {*} file
 * @param {*} data
 * @param {*} opts
 */
const writeJson = async (file, data, opts) => {
  await writeFile(file, JSON.stringify(data, null, 2) + "\n", opts);
};

/**
 * Build our private key file path in a consistent manner.
 * @param {*} keysDir Where we store our keys.
 * @param {*} name Which particular key is this?
 * @returns A file path to the private key.
 */
const privateKeyFile = (keysDir, name) => {
  return join(keysDir, `${name}.private.jwk.json`);
};

/**
 * Build our public key file path in a consistent manner.
 * @param {*} keysDir Where we store our keys.
 * @param {*} name Which particular key is this?
 * @returns A file path to the public key.
 */
const publicKeyFile = (keysDir, name) => {
  return join(keysDir, `${name}.public.jwk.json`);
};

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
const generateKeypair = async ({ keys, force }) => {
  // Create our 'keys' dir. When I said "keep it secret, keep it safe" I meant it!
  const keysDir = resolve(keys);
  await mkdir(keysDir, { recursive: true, mode: 0o700 });
  await writeFile(join(keysDir, ".gitignore"), "*.private.jwk.json\n");

  const key_options = {
    name: "ed25519",
    purpose: "Data Integrity (eddsa-rdfc-2022)",
    alg: "EdDSA",
    options: { crv: "Ed25519" },
  };
  const file = privateKeyFile(keysDir, key_options.name);
  if (!force && (await exists(file))) {
    console.log(
      `${key_options.name}: kept existing key ${file} (for ${key_options.purpose}). Pass --force to replace it.`,
    );
    return;
  }

  // Create our private key
  const { privateKey } = await generateKeyPair(key_options.alg, {
    ...key_options.options,
    extractable: true,
  });
  // Get it into a format we can work with
  const jwk = { ...(await exportJWK(privateKey)), alg: key_options.alg };
  // Give it an ID so it can be referred to later.
  jwk.kid = await calculateJwkThumbprint(jwk);

  // Save the keypair to disk.
  await writeJson(file, jwk, { mode: 0o600 });
  await writeJson(publicKeyFile(keysDir, key_options.name), toPublicJwk(jwk));
  console.log(
    `${key_options.name}: wrote new key pair to ${keysDir} (for ${key_options.purpose}, kid ${jwk.kid}).`,
  );
};

export { generateKeypair };
