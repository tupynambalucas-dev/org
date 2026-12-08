<context-hierarchy>
  <parent-context path="../AGENTS.md" description="Layer 1: Master Organization Meta-Repository Root Agent Context Router" />
  <system-instruction>
    AGENT: You are operating in the references bounded context of tupynambalucas-dev/org. If you have not read "../AGENTS.md" in this session, read it first before proceeding.
  </system-instruction>
</context-hierarchy>

# Organization Documentation Subsystem Agent Context (`references/`)

This document serves as the sovereign Layer-2 bounded context router for cross-repository architectural documentation in `org/references/`, structured according to the **Diataxis Framework**.

## Navigation by Quadrant

- [README.md](./README.md): Master organization documentation hub and comprehensive quadrant index.
- **Tutorials (`tutorials/`)**: Learning-oriented step-by-step lessons ([Creating and Wiring Your First Service Token](./tutorials/creating-and-wiring-your-first-service-token.md)).
- **How-To Guides (`how-to-guides/`)**: Problem-oriented operational runbooks ([Provisioning and Rotating Enterprise Tokens](./how-to-guides/provisioning-and-rotating-tokens.md)).
- **Technical Reference (`reference/`)**: Information-oriented specifications and inventories ([Token Taxonomy, Prefixes, and Organization Catalog](./reference/token-taxonomy-and-catalog.md)).
- **Architecture Explanation (`explanation/`)**: Understanding-oriented rationale and boundaries ([Token Planes, Prefixes, and DDD Boundaries](./explanation/token-planes-prefixes-and-ddd-boundaries.md)).

## Scoped Guardrails

1. **Strict Diataxis Separation**: Authors MUST respect quadrant boundaries:
   - `tutorials/`: Learning-oriented, chronological walkthroughs for onboarding.
   - `how-to-guides/`: Problem-oriented, actionable operational recipes.
   - `reference/`: Information-oriented, deterministic specifications, grammars, and catalogs.
   - `explanation/`: Understanding-oriented, architectural reasoning, security tradeoffs, and DDD boundaries.
2. **Layer 4+ Context Proliferation Prohibition**: Pure documentation subdirectories (`tutorials/`, `how-to-guides/`, `reference/`, `explanation/`) MUST NOT declare child `AGENTS.md` context routers or boilerplate `README.md` files. This parent router (`references/AGENTS.md`) governs all four quadrants.
3. **Zero-Emoji Invariant**: Strictly forbidden across all document titles, callouts, tables, and body text.
4. **Link Integrity**: All intra-repository links must be relative (`./` or `../`) and resolve to valid files on disk. Absolute `file:///` links are strictly forbidden.
5. **Language Policy**: Committed technical documentation under `references/` MUST be authored strictly in `en-US`.
6. **Secret Hygiene**: Never embed plaintext tokens, API keys, webhook URLs, or private keys in documentation; always use `<PLACEHOLDER>` syntax.
7. **Artifact Isolation**: Active and archived architectural plan suites (`pt-BR`) reside in `../.agents/plans/`, never in `references/`.
