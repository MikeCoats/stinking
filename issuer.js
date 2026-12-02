// SPDX-FileCopyrightText: 2026 Mike Coats <i.am@mikecoats.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { join, resolve } from "node:path";
import { mkdir, readFile } from "node:fs/promises";
import { exists, writeJson } from "./utils.js";
import { publicKeyFile } from "./key-pair.js";

const domainDir = (domain) => resolve(domain);

/**
 *
 * @param {*} param0
 * @returns
 */
const generateIssuer = async ({ domain, force }) => {
  if (!(await exists(publicKeyFile))) {
    console.log("TODO: error pub key not exist");
    return;
  }

  const ourDomainDir = domainDir(domain);
  const issuerFile = join(ourDomainDir, "issuer.jwk.json");

  if (!force && (await exists(issuerFile))) {
    console.log(`TODO`);
    return;
  }

  const key = JSON.parse(await readFile(publicKeyFile, "utf8"));

  await mkdir(ourDomainDir, { recursive: true, mode: 0o755 });

  // Our issuer is a bit of a mash-up between a CID and a Profile.
  // https://www.w3.org/TR/cid-1.0/#controlled-identifier-documents
  // https://www.imsglobal.org/spec/ob/v3p0/#org.1edtech.ob.v3p0.profile.class
  const id = `https://${domain}/issuer.jwk.json`;
  const type = ["Profile"];
  const verificationMethod = [
    {
      id: `${id}#${key.kid}`,
      type: "JsonWebKey",
      controller: id,
      publicKeyJwk: key,
    },
  ];
  const assertionMethod = [`${id}#${key.kid}`];
  const authentication = [`#${key.kid}`];

  const issuer = {
    id,
    type,
    verificationMethod,
    assertionMethod,
    authentication,
  };

  await writeJson(issuerFile, issuer, {});
};

export { generateIssuer };
