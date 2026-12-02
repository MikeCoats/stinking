// SPDX-FileCopyrightText: 2026 Mike Coats <i.am@mikecoats.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { join } from "node:path";
import { mkdir } from "node:fs/promises";
import { exists, writeJson, domainDir } from "./utils.js";

/**
 *
 * @param {*} param0
 * @returns
 */
const generateAchievement = async ({ domain, force }) => {
  const ourDomainDir = domainDir(domain);
  const achievementsDir = join(ourDomainDir, "achievements");
  const achievementFile = join(achievementsDir, "1.json");

  if (!force && (await exists(achievementFile))) {
    console.log(`TODO`);
    return;
  }
  await mkdir(achievementsDir, { recursive: true, mode: 0o755 });

  const id = `https://${domain}/achievements/1.json`;
  const type = ["Achievement"];
  const criteria = {
    narrative:
      "Having been observed collecting things, people can be nominated.",
  };
  const description =
    "This achievement certifies that the bearer is proficient in collecting things.";
  const name = "Thing Collector";

  const achievement = {
    id,
    type,
    criteria,
    description,
    name,
  };

  await writeJson(achievementFile, achievement, {});
};

export { generateAchievement };
