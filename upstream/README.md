# Organization Upstream Reference Aggregator (`org/upstream/`)

Central read-only upstream mirror aggregator for `tupynambalucas-dev/org`. Uses Mani `v0.36.0+` recursive `import:` to unify organization-level tooling references (`tools/mani`) with sovereign repository upstream catalogs (`foundation/upstream/mani.yaml`) without polluting `org/mani.yaml` or Git histories.

---

## 1. Architecture & Isolation Model

- **Zero-`cd` Operation**: Root wrapper tasks in [`../mani.yaml`](../mani.yaml) (`upstream-sync`, `upstream-setup`, `upstream-update`, `upstream-overview`) invoke `mani -c upstream/mani.yaml ...` directly from `org/`.
- **Clean-Bootstrap Safe**: Because `org/mani.yaml` does NOT use `import: [upstream/mani.yaml]`, initial workstation bootstrap (`mani run bootstrap`) works cleanly before `foundation/` is cloned.
- **Git & IDE Safety**: [`.gitignore`](./.gitignore) ignores `tools/` (zero `160000` gitlinks), [`.ignore`](./.ignore) and [`.rgignore`](./.rgignore) expose `!tools/**` to `ripgrep` and Antigravity `@` mentions, and `../tupynambalucas-dev.code-workspace` excludes `**/upstream/{tools,wsl,terminal}/**` from VS Code watchers and global search.

---

## 2. Aggregated Upstream Sources

| Source | Path / Import | Projects Included |
| :--- | :--- | :--- |
| **Org Tooling** | [`mani.yaml`](./mani.yaml) (`tools/mani/main` + worktree `tools/mani/v0.36.0`) | `mani` (`alajmo/mani` main + `v0.36.0` worktree) |
| **Foundation Upstreams** | `import: [../foundation/upstream/mani.yaml]` | `wsl-docs`, `wsl-src`, `wslg-src`, `wsl2-kernel`, `terminal-docs`, `terminal-src` |

---

## 3. Usage (From `org/` Root)

```bash
# Clone all upstream mirrors (or filter by tag, e.g., tags=wsl / tags=tools / tags=docs)
mani run upstream-sync
mani run upstream-sync tags=tools

# Enforce pushurl=DISABLED and sparse-checkout rules
mani run upstream-setup

# Update all locally cloned mirrors
mani run upstream-update

# Display read-only overview table
mani run upstream-overview
```

---

## 4. Navigation

- [Context Router (`AGENTS.md`)](./AGENTS.md)
- [Foundation Upstreams (`../foundation/upstream/README.md`)](../foundation/upstream/README.md)
- [Organization Root (`../README.md`)](../README.md)
