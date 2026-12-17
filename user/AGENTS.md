<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
  <system-instruction>
    AGENT: You are operating in the user professional namespace (org/user). If you have not read "../AGENTS.md" in this session, stop now and read it before proceeding. Global and repository constraints are mandatory.
  </system-instruction>
</context-hierarchy>

# User Professional Subsystem Agent Context Router (`org/user`)

Layer-2 context router for the individual developer namespace (`user/`) inside `tupynambalucas-dev/org`, coordinating `@tupynambalucas` personal repositories.

## Verification Commands (Commands-First)

```bash
mani sync
mani run status
mani run branch
```

## Workspace Navigation

| Structural Unit | Context Router / File | Documentation | Responsibility |
| :--- | :--- | :--- | :--- |
| **User Manifest** | [`mani.yaml`](./mani.yaml) | [`README.md`](./README.md) | Declarative Mani orchestration for `@tupynambalucas` repositories. |
| **Developer Profile** | [`profile/AGENTS.md`](./profile/AGENTS.md) | [`profile/README.md`](./profile/README.md) | Special GitHub profile repository and SVG stats renderer. |
| **Academic Lab** | [`academic-lab/AGENTS.md`](./academic-lab/AGENTS.md) | [`academic-lab/README.md`](./academic-lab/README.md) | Academic research monorepo and Docusaurus knowledge base. |

## Identity Guardrails

- **Git Identity Override**: `Tupynamba Lucas V. R.` (`tupynambalucas@gmail.com`) signed with `~/.ssh/github_tupynambalucas_ed25519.pub` (auto-selected via `.gitconfig` conditional include).
