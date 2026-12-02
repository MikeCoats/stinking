// SPDX-FileCopyrightText: 2026 Mike Coats <i.am@mikecoats.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { writeFile, access } from "node:fs/promises";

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

export { exists, writeJson };
