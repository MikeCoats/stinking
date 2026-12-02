// SPDX-FileCopyrightText: 2026 Mike Coats <i.am@mikecoats.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { join } from "node:path";
import { mkdir } from "node:fs/promises";
import { exists, writeJson, domainDir, readJson } from "./utils.js";
import { createHash, randomBytes } from "node:crypto";

/**
 *
 * @param {*} param0
 * @returns
 */
const generateCredential = async ({ domain, force, email }) => {
  const ourDomainDir = domainDir(domain);
  const credentialsDir = join(ourDomainDir, "credentials");
  const credentialFile = join(credentialsDir, "1.json");

  if (!force && (await exists(credentialFile))) {
    console.log(`TODO`);
    return;
  }
  await mkdir(credentialsDir, { recursive: true, mode: 0o755 });

  const achievementFile = join(domain, "achievements", "1.json");
  if (!(await exists(achievementFile))) {
    console.log(`TODO`);
    return;
  }
  const achievement = await readJson(achievementFile);

  const salt = randomBytes(16).toString("hex");
  const hash = createHash("sha256")
    .update(email + salt, "utf8")
    .digest("hex");
  const identifier = {
    type: "IdentityObject",
    identityType: "emailAddress",
    hashed: true,
    salt,
    identityHash: `sha256${hash}`,
  };

  const context = [
    "https://www.w3.org/ns/credentials/v2",
    "https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json",
  ];
  const id = `https://${domain}/credentials/1.json`;
  const type = [
    "VerifiableCredential",
    "OpenBadgeCredential",
    "AchievementCredential",
  ];
  const name = "Thing Collector Certificate";
  const description = "Proficiency in collecting things.";
  const issuer = `https://${domain}/issuer.jwk.json`;
  const validFrom = "2026-01-01T12:34:56Z";
  //const validUntil;
  const credentialSubject = {
    identifier,
    type: ["AchievementSubject"],
    achievement,
  };
  //const credentialStatus;
  //const credentialSchema;
  //const refreshService;
  //const termsOfUse;
  //const evidence;

  const credential = {
    "@context": context,
    id,
    type,
    name,
    description,
    issuer,
    validFrom,
    credentialSubject,
  };

  await writeJson(credentialFile, credential, {});
};

export { generateCredential };
