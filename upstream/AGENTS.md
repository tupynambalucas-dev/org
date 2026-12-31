<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
</context-hierarchy>

# Aggregated Upstream Reference Mirrors (`org/upstream/`)

Layer-2 bounded context router for the organization-wide read-only upstream mirror aggregator (`org/upstream/mani.yaml`), combining local tooling mirrors (`tools/mani`) with child repository upstream manifests (`../foundation/upstream/mani.yaml`) via Mani's native `import:` mechanism.

## Verification Commands (Commands-First)

```bash
# Run directly from org/ root without cd
mani run upstream-sync
mani run upstream-setup
mani run upstream-update
mani run upstream-overview

# Validate aggregated schema directly
mani -c upstream/mani.yaml check
```

## Architectural Boundaries & Guardrails

- **Decoupled from `org/mani.yaml` `import:`**: `org/mani.yaml` MUST NEVER `import:` `upstream/mani.yaml` directly so clean workstation bootstraps (`mani run bootstrap`) do not fail before `foundation/` exists and third-party mirrors never enter `target: all`.
- **Read-Only Mirrors**: Every cloned upstream repository MUST enforce `remote.origin.pushurl=DISABLED`.
- **Git Isolation & Local Indexing Triad**:
  - [`.gitignore`](./.gitignore) ignores `tools/` so zero `160000` gitlinks enter `org`.
  - [`.ignore`](./.ignore) and [`.rgignore`](./.rgignore) un-ignore `!tools/**` for `ripgrep` and Antigravity `@` discovery, while VS Code workspaces exclude `**/upstream/{tools,wsl,terminal}/**` from watchers and global search.
  - `sync_gitignore: false` is mandatory in [`mani.yaml`](./mani.yaml).
- **3-Layer Ceiling**: Never create `AGENTS.md` files inside `tools/` or cloned upstream directories.

## Navigation

- [Upstream Aggregator Guide (`README.md`)](./README.md)
- [Foundation Upstream Router (`../foundation/upstream/AGENTS.md`)](../foundation/upstream/AGENTS.md)
- [Organization Root Router (`../AGENTS.md`)](../AGENTS.md)
