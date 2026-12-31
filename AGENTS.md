# Master Organization Meta-Repository Agent Context Router (`tupynambalucas-dev/org`)

Layer-1 root context router and DDD Context Map entrypoint for `tupynambalucas-dev/org` (`projects/org/`), orchestrating core, product ecosystem, and developer repositories via Mani (`mani.yaml`) and multi-root IDE workspaces.

## Verification Commands (Commands-First)

```bash
# Multi-repository status, Taskfile list, bootstrap, and cross-repo audits
task --list
mani run overview
mani run audit-mani
mani run audit-agents
mani run external-overview
mani run external-audit
```

## Architectural Boundaries & Ubiquitous Language

- **Orchestrator Role**: Coordinates sovereign repositories declaratively via [`mani.yaml`](./mani.yaml) (multi-repo fleet) and [`Taskfile.yml`](./Taskfile.yml) (`taskfiles/*.yml` task execution) without coupling Git histories; Git submodules (`160000` gitlinks) are permanently forbidden.
- **Tier Taxonomy**: `core` (governance, agent-mesh, foundation, platform, docs), `ecosystem` (commercial SaaS, internal assets, OSS, clients), and `user` (`@tupynambalucas` personal namespace).
- **Dual Plugin Consumption**: Root [`.agents/plugins.json`](./.agents/plugins.json) loads `agent-mesh/plugins/packages` directly for hot-reload; standalone repos consume `@tupynambalucas-dev/agent-mesh` via `catalogs.plugins-stack`.

## Bounded Context Navigation

| Tier | Repository / Unit | Context Router | Documentation | DDD Role |
| :---: | :--- | :--- | :--- | :--- |
| **Root** | **Org Orchestrator (`.`)** | [`AGENTS.md`](./AGENTS.md) | [`README.md`](./README.md) | Context Map & Mani orchestrator ([`mani.yaml`](./mani.yaml)). |
| **Core** | **Org References (`references/`)** | [`references/AGENTS.md`](./references/AGENTS.md) | [`references/README.md`](./references/README.md) | Cross-repo Diataxis hub & enterprise token governance. |
| **Core** | **External Mirrors (`external/`)** | [`external/AGENTS.md`](./external/AGENTS.md) | [`external/README.md`](./external/README.md) | Centralized read-only third-party reference mirrors (`tupynambalucas-dev/external`). |
| **Core** | **Governance (`.github`, `.github-private`)** | [`.github/AGENTS.md`](./.github/AGENTS.md) | [`.github-private/AGENTS.md`](./.github-private/AGENTS.md) | Community defaults, reusable workflows, private AI policies. |
| **Core** | **Agent Mesh (`agent-mesh/`)** | [`agent-mesh/AGENTS.md`](./agent-mesh/AGENTS.md) | [`agent-mesh/README.md`](./agent-mesh/README.md) | Open Host Service: MCP servers, domain plugins, skills. |
| **Core** | **Foundation (`foundation/`)** | [`foundation/AGENTS.md`](./foundation/AGENTS.md) | [`foundation/README.md`](./foundation/README.md) | Open Host Service: Machine identities, Identity Portal, WSL2, `gh-tl`. |
| **Core** | **Platform (`platform/`)** | [`platform/AGENTS.md`](./platform/AGENTS.md) | [`platform/README.md`](./platform/README.md) | Platform runtime & Published Language (`shared/core`, `shared/config`). |
| **Core** | **Docs Hub (`docs/`)** | [`docs/AGENTS.md`](./docs/AGENTS.md) | [`docs/README.md`](./docs/README.md) | Multi-portal Docusaurus v3 delivery (`docs-core`, `docs-ecosystem`). |
| **Prod** | **Ecosystem (`ecosystem/`)** | [`ecosystem/AGENTS.md`](./ecosystem/AGENTS.md) | [`ecosystem/README.md`](./ecosystem/README.md) | Commercial SaaS, internal assets, OSS, and B2B client portfolio. |
| **User** | **Developer (`user/`)** | [`user/AGENTS.md`](./user/AGENTS.md) | [`user/README.md`](./user/README.md) | Personal `@tupynambalucas` namespace (`profile/`, `academic-lab/`). |

## Operational & Security Guardrails

- **3-Layer Ceiling & Global Rules**: Inherited globally from `agent-mesh/plugins/packages/atelier/rules/AGENTS.md`; never duplicate universal invariants in child routers.
- **Zero-Plaintext-Secret Invariant**: Resolve credentials exclusively via Infisical (`infisical run -- ...`) or process environment variables; never commit `.env` files.
- **Sovereign Git Boundaries**: Run Git mutations strictly inside the target repository boundary; never mix commits across sibling repositories.

## Architectural Plans & Dual-Storage Matrix

- Plans reside under `<target-repo>/.agents/plans/{pending,backlog,completed,superseded}/<slug>/` in `pt-BR` and stay mirrored with SHA-256 parity in `<appDataDir>/brain/<conversation-id>/<slug>/`.

## Required Skills

- **Atelier**: `router-architect`, `skill-architect`, `rule-architect`, `hook-architect`, `plugin-architect`, `plan-architect`.
- **Identity & Secrets**: `app-manifest-architect`, `github-app-operator`, `discord-app-operator`, `gcloud-app-operator`, `identity-portal-dev`, `identity-pr-gates`, `infisical-vault-operator`, `secret-rotation-operator`.
- **GitHub & Repo**: `github-org-operator`, `github-ruleset-operator`, `github-security-auditor`, `github-repo-architect`, `readme-architect`, `readme-auditor`, `pnpm-workspace-architect`, `community-health-architect`, `license-architect`, `mani-operator`, `github-flow-operator`, `ci-workflow-architect`, `ci-run-debugger`, `release-please-operator`, `changelog-cliff-operator`.
