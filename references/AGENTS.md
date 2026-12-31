<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
</context-hierarchy>

# Organization Documentation Subsystem Agent Context Router (`org/references`)

Layer-2 bounded context router for cross-repository architectural documentation in `org/references/`, structured according to the **Diataxis Framework**.

## Verification Commands (Commands-First)

```bash
node ../agent-mesh/plugins/packages/atelier/skills/router-architect/scripts/audit-agents.cjs --repo .. --strict
node ../agent-mesh/plugins/packages/github-repo/skills/readme-auditor/scripts/audit-readme.cjs ./README.md
```

## Architectural Boundaries & Ubiquitous Language

- **Diataxis Separation**: Strictly partition content into Tutorials (learning), How-To Guides (task recipes), Reference (deterministic specs/catalogs), and Explanation (architectural rationale).
- **External Reference Mirrors (`tupynambalucas-dev/external`)**: Never clone third-party repositories inside `org/references/`. All read-only third-party docs and source mirrors (`tools/mani`, `microsoft/*`) live centrally in [`../external/AGENTS.md`](../external/AGENTS.md) (`mani run external-sync`, `mani run external-overview`, `mani run external-audit`).
- **Cross-Repo Authority**: Serves as the authoritative specification hub for enterprise token planes (`ci-`, `ops-`, `app-`, `bot-`, `sys-`, `audit-`), permission ceilings, and DDD boundaries.

## Navigation Table

| Quadrant | Entrypoint | Focus |
| :--- | :--- | :--- |
| **Hub** | [`README.md`](./README.md) | Master organization documentation hub and quadrant index. |
| **Tutorials** | [`tutorials/`](./tutorials/) | Learning-oriented onboarding walkthroughs ([First Service Token](./tutorials/creating-and-wiring-your-first-service-token.md)). |
| **How-To Guides** | [`how-to-guides/`](./how-to-guides/) | Actionable operational runbooks ([Provisioning & Rotating Tokens](./how-to-guides/provisioning-and-rotating-tokens.md)). |
| **Reference** | [`reference/`](./reference/) | Deterministic specifications and catalogs ([Token Taxonomy & Catalog](./reference/token-taxonomy-and-catalog.md)). |
| **Explanation** | [`explanation/`](./explanation/) | Architectural reasoning and DDD boundaries ([Token Planes & DDD Boundaries](./explanation/token-planes-prefixes-and-ddd-boundaries.md)). |

## Operational & Security Guardrails

- **Layer 4+ Prohibition**: Quadrant folders (`tutorials/`, `how-to-guides/`, `reference/`, `explanation/`) MUST NOT declare child `AGENTS.md` or boilerplate `README.md`.
- **Zero-Plaintext-Secret Invariant**: Use `<YOUR_VARIABLE_NAME>` placeholders in all runbooks and catalogs; never embed live tokens or keys.
- **Relative Link Hygiene**: All intra-repository links MUST use relative paths (`./`, `../`) verified on disk.

## Architectural Plans & Dual-Storage Matrix

- Active and archived `pt-BR` plan suites reside in `../.agents/plans/{pending,backlog,completed,superseded}/<slug>/` (mirrored in `<appDataDir>/brain/<conversation-id>/<slug>/`), never inside `references/`.

## Required Skills

- `docusaurus-architect`, `readme-architect`, `readme-auditor`, `router-architect`.
