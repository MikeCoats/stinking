// SPDX-FileCopyrightText: 2026 Mike Coats <i.am@mikecoats.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { writeFile, access, readFile } from "node:fs/promises";
import { resolve } from "node:path";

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
 * Read JSON from a file.
 * @param file
 * @returns {Promise<any>}
 */
const readJson = async (file) => {
  return JSON.parse(await readFile(file, "utf8"));
};

/**
 * Turn a domain into a path.
 * @param domain
 * @returns {*}
 */
const domainDir = (domain) => resolve(domain);

export { exists, writeJson, readJson, domainDir };
