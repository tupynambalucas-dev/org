# Master Organization Meta-Repository Agent Context Router (`tupynambalucas-dev/org`)

Layer-1 root context router and DDD Context Map entrypoint for `tupynambalucas-dev/org` (`projects/org/`), orchestrating core, product ecosystem, and developer repositories via Mani (`mani.yaml`) and multi-root IDE workspaces.

## Verification Commands (Commands-First)

```bash
# Multi-repository status, sync, and cross-repo AGENTS.md audit
mani run overview
mani run audit-agents
mani sync --tags core
```

## Context Map & Workspace Navigation

| Tier | Repository / Unit | Context Router | Documentation | DDD Role |
| :---: | :--- | :--- | :--- | :--- |
| **Root** | **Org Orchestrator (`.`)** | [`AGENTS.md`](./AGENTS.md) | [`README.md`](./README.md) | Context Map & Mani orchestrator ([`mani.yaml`](./mani.yaml)). |
| **Core** | **Org References (`references/`)** | [`references/AGENTS.md`](./references/AGENTS.md) | [`references/README.md`](./references/README.md) | Cross-repo Diataxis hub & enterprise token governance. |
| **Core** | **Governance (`.github`, `.github-private`)** | [`.github/AGENTS.md`](./.github/AGENTS.md) | [`.github-private/AGENTS.md`](./.github-private/AGENTS.md) | Community defaults, reusable workflows, private AI policies. |
| **Core** | **Agent Mesh (`agent-mesh/`)** | [`agent-mesh/AGENTS.md`](./agent-mesh/AGENTS.md) | [`agent-mesh/README.md`](./agent-mesh/README.md) | Open Host Service: MCP servers, 18 domain plugins, skills. |
| **Core** | **Foundation (`foundation/`)** | [`foundation/AGENTS.md`](./foundation/AGENTS.md) | [`foundation/README.md`](./foundation/README.md) | Open Host Service: Machine identities, Token Broker, WSL2, `gh-tl`. |
| **Core** | **Platform (`platform/`)** | [`platform/AGENTS.md`](./platform/AGENTS.md) | [`platform/README.md`](./platform/README.md) | Platform runtime & Published Language (`shared/core`, `shared/config`). |
| **Core** | **Docs Hub (`docs/`)** | [`docs/AGENTS.md`](./docs/AGENTS.md) | [`docs/README.md`](./docs/README.md) | Multi-portal Docusaurus v3 delivery (`docs-core`, `docs-ecosystem`). |
| **Prod** | **Ecosystem (`ecosystem/`)** | [`ecosystem/AGENTS.md`](./ecosystem/AGENTS.md) | [`ecosystem/README.md`](./ecosystem/README.md) | Commercial SaaS, internal assets, OSS, and B2B client portfolio. |
| **User** | **Developer (`user/`)** | [`user/profile/AGENTS.md`](./user/profile/AGENTS.md) | [`user/academic-lab/AGENTS.md`](./user/academic-lab/AGENTS.md) | Personal `@tupynambalucas` profile and academic lab. |

## Operational & Plugin Guardrails

- **Dual Plugin Consumption**: Root [`.agents/plugins.json`](./.agents/plugins.json) loads `agent-mesh/plugins/packages` directly for hot-reload; standalone repos consume `@tupynambalucas-dev/agent-mesh` via `catalogs.plugins-stack`.
- **Sovereign Repositories**: Managed via `mani`; Git submodules (`160000` gitlinks) are permanently forbidden.
- **3-Layer Ceiling & Global Rules**: Inherited globally from `agent-mesh/plugins/packages/atelier/rules/AGENTS.md` (never duplicate in child routers).

## Architectural Plans & Dual-Storage Matrix

- Plans reside under `<target-repo>/.agents/plans/{pending,completed,superseded}/<slug>/` in `pt-BR` and stay mirrored in `<appDataDir>/brain/<conversation-id>/<slug>/`.

## Required Skills

- **Atelier**: `router-architect`, `skill-architect`, `rule-architect`, `hook-architect`, `plugin-architect`, `plan-architect`.
- **Identity & Secrets**: `app-manifest-architect`, `github-app-operator`, `discord-app-operator`, `gcloud-app-operator`, `identity-portal-dev`, `identity-pr-gates`, `token-broker-operator`, `infisical-vault-operator`, `secret-rotation-operator`.
- **GitHub & Repo**: `github-org-operator`, `github-ruleset-operator`, `github-security-auditor`, `github-repo-architect`, `readme-architect`, `readme-auditor`, `pnpm-workspace-architect`, `community-health-architect`, `license-architect`, `mani-operator`, `github-flow-operator`, `ci-workflow-architect`, `ci-run-debugger`, `release-please-operator`, `changelog-cliff-operator`.
