# Organization Technical Documentation Hub (`references/`)

Authoritative cross-repository engineering documentation for the `tupynambalucas-dev/org` enterprise meta-repository, organized according to the **Diataxis Framework**.

---

## 1. Documentation Quadrants

The documentation is partitioned into four distinct quadrants, each serving a specific developer and AI agent interaction mode:

```text
references/
├── tutorials/       # Learning-oriented: step-by-step guidance for onboarding
├── how-to-guides/   # Problem-oriented: task-focused recipes for operational goals
├── reference/       # Information-oriented: deterministic grammars, matrices, and catalogs
└── explanation/     # Understanding-oriented: architectural rationale, security models, and DDD boundaries
```

---

## 2. Master Navigation Index

### 2.1 Tutorials (Learning-Oriented)

Practical lessons to onboard engineers and AI agents by walking through a complete workflow from scratch:

- [Creating and Wiring Your First Service Token](./tutorials/creating-and-wiring-your-first-service-token.md): End-to-end walkthrough for deriving a canonical token name, scoping least-privilege permissions, vaulting in Infisical, wiring GitHub Actions, and validating a live deployment for a new Layer-3 Bounded Context.

### 2.2 How-To Guides (Problem-Oriented)

Task-focused runbooks and operational recipes for concrete day-to-day scenarios:

- [Provisioning and Rotating Enterprise Tokens](./how-to-guides/provisioning-and-rotating-tokens.md): Actionable recipes for provisioning `ci-*` Cloudflare deploy tokens (including the Workflows `code: 10105` rule), configuring the high-freedom `ops-agent-mesh-mcp-cloudflare` MCP token, isolating `bot-*` Discord tokens from `app-*` webhooks, configuring `sys-*` Meta Graph API tokens, and executing zero-downtime rotations.

### 2.3 Technical Reference (Information-Oriented)

Authoritative grammars, prefix matrices, permission ceilings, TTL tables, and repository catalogs:

- [Token Taxonomy, Prefixes, and Organization Catalog](./reference/token-taxonomy-and-catalog.md): Complete specification of all six canonical prefixes (`ci-`, `ops-`, `app-`, `bot-`, `sys-`, `audit-`), TTL policies, exact Cloudflare OpenAPI `x-api-token-group` permission sets, hard security ceilings, and the full inventory across `agent-mesh`, `foundation`, `platform/communications/`, `docs`, and `ecosystem`.

### 2.4 Architecture Explanation (Understanding-Oriented)

Deep architectural context, security design rationale, and Domain-Driven Design boundaries:

- [Token Planes, Prefixes, and DDD Boundaries](./explanation/token-planes-prefixes-and-ddd-boundaries.md): Why `tupynambalucas-dev` separates credentials into six distinct security planes (`ci-`, `ops-`, `app-`, `bot-`, `sys-`, `audit-`), how prefixes map 1:1 to monorepo Bounded Contexts, why stateless Workers never hold Bot Tokens, and why MCP operational tokens combine high operational freedom with a hard anti-escalation ceiling.

---

## 3. External Reference Mirrors (`tupynambalucas-dev/external`)

Third-party reference source trees and documentation mirrors (`alajmo/mani`, Microsoft WSL, and Windows Terminal) are intentionally kept outside `references/` to preserve pure Diataxis quadrants. They are cataloged centrally in [`../external/README.md`](../external/README.md) and hydrated on demand from the `org/` root:

```bash
mani run external-sync
mani run external-setup
mani run external-overview
mani run external-audit
```

---

## 4. Governance and Documentation Standards

- All documents strictly adhere to GitHub Flavored Markdown (GFM) and the Zero-Emoji Invariant.
- All intra-repository links must be relative (`./` or `../`) and resolve to existing files on disk. Absolute `file:///` links are strictly forbidden.
- Technical documentation under `references/` is authored strictly in `en-US`.
- Plaintext secrets are strictly forbidden; use `<YOUR_VARIABLE_NAME>` placeholders.
- Active and completed execution plans (`pt-BR`) are maintained separately under `../.agents/plans/` (ignored by Git).
