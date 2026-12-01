# SPDX-FileCopyrightText: 2026 Mike Coats <i.am@mikecoats.com>
# SPDX-License-Identifier: AGPL-3.0-or-later

# List available recipes
default:
    @just --list

# Run every check that CI runs
ci: fmt lint test reuse package

# Check formatting
fmt:
    npx prettier --check .

# Fix formatting
fmt-fix:
    npx prettier --write .

lint:
    npx eslint --max-warnings 0 .

test:
    node --test

reuse:
    reuse lint

package:
    npx publint
    npm pack --dry-run
