<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
  <system-instruction>
    AGENT: You are operating in the references bounded context of tupynambalucas-dev/org. If you have not read "../AGENTS.md" in this session, stop now and read it before proceeding. Global and repository constraints are mandatory.
  </system-instruction>
</context-hierarchy>

# Organization Documentation Subsystem Agent Context Router (`org/references`)

Layer-2 bounded context router for cross-repository architectural documentation in `org/references/`, structured according to the **Diataxis Framework**.

## Verification Commands (Commands-First)

```bash
node ../agent-mesh/plugins/packages/atelier/skills/router-architect/scripts/audit-agents.cjs --repo .. --strict
```

## Navigation by Quadrant

| Quadrant | Entrypoint | Focus |
| :--- | :--- | :--- |
| **Hub** | [`README.md`](./README.md) | Master organization documentation hub and quadrant index. |
| **Tutorials** | [`tutorials/`](./tutorials/) | Learning-oriented onboarding walkthroughs ([First Service Token](./tutorials/creating-and-wiring-your-first-service-token.md)). |
| **How-To Guides** | [`how-to-guides/`](./how-to-guides/) | Actionable operational runbooks ([Provisioning & Rotating Tokens](./how-to-guides/provisioning-and-rotating-tokens.md)). |
| **Reference** | [`reference/`](./reference/) | Deterministic specifications and catalogs ([Token Taxonomy & Catalog](./reference/token-taxonomy-and-catalog.md)). |
| **Explanation** | [`explanation/`](./explanation/) | Architectural reasoning and DDD boundaries ([Token Planes & DDD Boundaries](./explanation/token-planes-prefixes-and-ddd-boundaries.md)). |

## Scoped Guardrails

- **Strict Diataxis Separation**: Never mix tutorial steps, reference tables, and architectural rationale in the same quadrant.
- **Layer 4+ Prohibition**: Quadrant folders (`tutorials/`, `how-to-guides/`, `reference/`, `explanation/`) MUST NOT declare child `AGENTS.md` or boilerplate `README.md`.
- **Artifact Isolation**: Active and archived `pt-BR` plan suites reside in `../.agents/plans/`, never in `references/`.

## Required Skills

- `docusaurus-architect`, `readme-architect`, `router-architect`.
