<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
</context-hierarchy>

# User Professional Subsystem Agent Context Router (`org/user`)

Layer-2 context router for the individual developer namespace (`user/`) inside `tupynambalucas-dev/org`, coordinating `@tupynambalucas` personal repositories via Mani.

## Verification Commands (Commands-First)

```bash
mani sync
mani run status
mani run branch
```

## Architectural Boundaries & Ubiquitous Language

- **Personal Namespace Isolation**: Repositories under `user/` belong to the personal `@tupynambalucas` GitHub account and remain decoupled from corporate `tupynambalucas-dev` governance and commercial `ecosystem/` products.
- **Mani Sub-Orchestration**: Local [`mani.yaml`](./mani.yaml) manages personal repository sync without Git submodules.

## Bounded Context Navigation

| Structural Unit | Context Router / File | Documentation | Responsibility |
| :--- | :--- | :--- | :--- |
| **User Manifest** | [`mani.yaml`](./mani.yaml) | [`README.md`](./README.md) | Declarative Mani orchestration for `@tupynambalucas` repositories. |
| **Developer Profile** | [`profile/AGENTS.md`](./profile/AGENTS.md) | [`profile/README.md`](./profile/README.md) | Special GitHub profile repository and SVG stats renderer. |
| **Academic Lab** | [`academic-lab/AGENTS.md`](./academic-lab/AGENTS.md) | [`academic-lab/README.md`](./academic-lab/README.md) | Academic research monorepo and Docusaurus knowledge base. |

## Operational & Security Guardrails

- **Git Identity Override**: Commits inside `user/*` MUST use `Tupynamba Lucas V. R.` (`tupynambalucas@gmail.com`) signed with `~/.ssh/github_tupynambalucas_ed25519.pub` (auto-selected via `.gitconfig` conditional include).
- **Zero-Plaintext-Secret Invariant**: Never commit personal PATs or `.env` files; resolve tokens via Infisical or environment variables.

## Architectural Plans & Dual-Storage Matrix

- Personal repository `pt-BR` plan suites reside under `<child-repo>/.agents/plans/{pending,backlog,completed,superseded}/<slug>/` and are mirrored in `<appDataDir>/brain/<conversation-id>/<slug>/`.

## Required Skills

- `mani-operator`, `router-architect`, `readme-architect`, `developer-profile-architect`, `github-flow-operator`.
