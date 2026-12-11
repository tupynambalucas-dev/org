# Token Planes, Prefixes, and DDD Boundaries

This architectural explanation details **why** `tupynambalucas-dev` classifies every credential into one of seven strict security planes (`ci-`, `ops-`, `admin-`, `app-`, `bot-`, `sys-`, `audit-`), how those prefixes map deterministically to repositories and Domain-Driven Design (DDD) Bounded Contexts, and how permission ceilings eliminate blast-radius coupling across the organization.

---

## 1. The Atomic Token Principle (`1 Token = 1 Principal / 1 Service`)

Sharing a single generic secret such as `CLOUDFLARE_API_TOKEN` across multiple repositories or unrelated services creates three structural failures:

1. **Blast-Radius Amplification**: A compromised CI workflow in one repository gains write access to unrelated production Workers, DNS records, R2 buckets, or identity infrastructure.
2. **Rotation Paralysis**: Rotating one shared token forces simultaneous coordinated updates across every repository, vault, and local developer workstation.
3. **Opaque Audit Trails**: Provider audit logs (Cloudflare, Discord, Meta, Infisical) cannot distinguish whether a mutation originated from GitHub Actions, an AI agent MCP session, or a production runtime Worker.

To eliminate all three failures, `tupynambalucas-dev` enforces the **Atomic Token Principle**: every distinct principal and Bounded Context receives its own deterministically named credential, scoped to the minimum permission ceiling required for its role and bound to an explicit Time-To-Live (TTL) rotation cadence.

---

## 2. Why Seven Prefixes? Understanding the Security Planes

Every token name starts with a mandatory lowercase prefix that immediately tells engineers, reviewers, and AI agents **who holds the token, where it is allowed to live, and what it is permitted to touch**.

```mermaid
flowchart LR
    subgraph Planes ["Enterprise Credential Planes"]
        CI["ci-* (CI/CD Deployments)\nGitHub Actions + Infisical\nTTL: 90 days"]
        OPS["ops-* (Everyday Ops & MCP)\nAgent Mesh & AI Tooling /cloudflare\nTTL: 90 days"]
        ADMIN["admin-* (Tier-2 Break-Glass)\nOrg & Identity /admin/cloudflare\nTTL: 30 days (Infisical-first)"]
        APP["app-* (Service Runtime Secrets)\nWorker/Runtime Secrets + Infisical\nTTL: 180 days"]
        BOT["bot-* (Chat/Guild Bot Identities)\nMCP Local / Dedicated Bot Worker\nTTL: 180 days"]
        SYS["sys-* (External Org System Users)\nMeta Business Portfolio / B2B\nTTL: 180 days (or 60d)"]
        AUDIT["audit-* (Read-Only Compliance)\nSecurity Scanners / Dashboards\nTTL: 180 days"]
    end
```

### 2.1 `ci-` (Continuous Integration and Deployment Plane)
- **Principal**: Automated GitHub Actions workflows deploying a single Worker, Pages project, or artifact.
- **Why it is separate**: CI runners are ephemeral, public-IP cloud environments that must **never** hold broad operational privileges. A `ci-` token can deploy **only its assigned target** (e.g., Per-Worker `Individual Workers Editor`).
- **Forbidden**: Sharing across repositories, holding `Account API Tokens: Write`, or being used interactively by local AI agents.

### 2.2 `ops-` (Interactive Operations and AI Agent MCP Plane — Tier 1)
- **Principal**: Maintainer workstations and sovereign MCP servers (such as `@tupynambalucas-dev/plugin-cloudflare` connecting to `https://mcp.cloudflare.com/mcp`).
- **Why it is separate**: Operational tasks span multiple products (DNS, Email Routing, Email Sending, Workers V2 in-place renames, R2, D1, KV, Queues, Observability, Cloudflare One). Restricting `ops-` to a single Worker would cause constant `HTTP 403` friction.
- **High-Freedom Controlled Ceiling**: `ops-agent-mesh-mcp-cloudflare` intentionally receives broad operational write permissions across developer platform products, paired with a **Hard Anti-Escalation Ceiling** that permanently forbids `Account API Tokens: Write`, `Account Members: Write`, `Billing: Write`, and `Account Settings: Write`. It is stored in Infisical `Agent Mesh & AI Tooling` (`/cloudflare`) and local `org/.env`, and is **never** stored in GitHub Actions.

### 2.3 `admin-` (Break-Glass Token & Control-Plane Administration — Tier 2)
- **Principal**: Organization Admins and human-approved `cf` CLI sessions (`cloudflare-token-admin-operator`) creating, editing, rolling, or revoking other API tokens.
- **Why it is separate**: `Account API Tokens: Write` enables minting arbitrary tokens, so it must NEVER coexist with ambient everyday `ops-` credentials. Isolating `admin-org-cloudflare-tokens` (`cfat_*`, `30 days` TTL) exclusively inside Infisical `Organization & Identity` (`/admin/cloudflare`) — injected on-demand via `infisical run` as primary mode, with `cf --profile org-admin` OAuth as fallback — grants admins full CLI token automation without any ambient self-escalation path.

### 2.4 `app-` (Runtime Application and Service-to-Service Plane)
- **Principal**: Running production services authenticating inbound callers, verifying cryptographic webhooks, or calling downstream endpoints.
- **Why it is separate**: Runtime credentials (`NOTIFICATIONS_API_KEY`, `TURNSTILE_SECRET_KEY`, `DISCORD_WEBHOOK_*`, `META_APP_SECRET`, `META_WEBHOOK_VERIFY_TOKEN`, `DISCORD_PUBLIC_KEY`) represent application-layer trust, not cloud infrastructure control. Compromising an `app-` secret cannot redeploy code or alter DNS.

### 2.4 `bot-` (Chat and Community Bot Identity Plane)
- **Principal**: Autonomous bot identities declared as Single Source of Truth (SSOT) manifests under `foundation/identity/apps/discord/`.
- **Why it is separate**: A Discord Bot Token (`bot-foundation-discord-org-communications`) has guild-level REST capabilities (`MANAGE_CHANNELS`, `MANAGE_WEBHOOKS`, RBAC overwrites). Isolating `bot-` from `app-` enforces our **Stateless Notification Hub Invariant**: `platform/communications/notifications` (`notify.tupynambalucas.dev`) holds **only** channel-scoped `app-` Incoming Webhooks and **never** receives a `bot-` token. Only `@tupynambalucas-dev/mcp-discord` (local ops) and the dedicated `platform/communications/discord` Bounded Context (Phase 6A) may hold `bot-` credentials.

### 2.5 `sys-` (External Organization System User Plane)
- **Principal**: Organization-owned machine accounts inside third-party business portfolios, most notably Meta Business Portfolio System Users (`sys-platform-communications-meta-graph`).
- **Why it is separate**: Unlike user OAuth tokens (which expire or break when a human changes passwords) or app-level HMAC secrets (`app-`), a Meta System User Token holds scoped business asset permissions (`whatsapp_business_messaging`, `instagram_content_publish`). Naming it `sys-` makes its organizational ownership and strict outbound/editorial boundary unmistakable.

### 2.6 `audit-` (Read-Only Security and Compliance Plane)
- **Principal**: Automated drift scanners, security posture auditors, and read-only telemetry dashboards.
- **Why it is separate**: Guarantees zero mutation capability (`Read` / `Metadata Read-Only` only) so monitoring tools can inspect state broadly without any write surface.

---

## 3. Mapping Prefixes to Repositories and Bounded Contexts

Our naming grammar binds each token directly to its monorepo Bounded Context (`<repo>/<context>/<component>`):

```text
<prefix>-<repo-or-scope>-<context>[-<component>]-<role>
```

| Prefix | Real Example in `tupynambalucas-dev` | Repository | Bounded Context | Why This Prefix Applies |
| :--- | :--- | :--- | :--- | :--- |
| **`ci-`** | `ci-platform-communications-notifications-deploy` | `platform` | `communications/notifications` | Deployed exclusively by `platform/.github/workflows/deploy-notifications.yml` with Per-Worker `Individual Workers Editor`. |
| **`ci-`** | `ci-foundation-identity-portal-deploy` | `foundation` | `identity/portal` | Deployed by `foundation/.github/workflows/deploy-portal.yml`; adds Account `Workers Scripts: Edit` specifically because it declares the Cloudflare Workflow `pr-gate-evaluator`. |
| **`ci-`** | `ci-platform-communications-discord-deploy` | `platform` | `communications/discord` *(Phase 6A)* | Isolates future Discord Interactions Worker deploys from `notifications` and `meta`. |
| **`ci-`** | `ci-platform-communications-meta-deploy` | `platform` | `communications/meta` *(Phase 6B)* | Isolates future Meta Outbound/Editorial Worker + Workflows + R2 media bucket deploys. |
| **`ci-`** | `ci-docs-pages-deploy` | `docs` | `docs` (Cloudflare Pages) | Scoped exclusively to `Cloudflare Pages: Edit` for `tupynambalucas-docs`. |
| **`ops-`** | `ops-agent-mesh-mcp-cloudflare` | `agent-mesh` | `plugins/packages/cloudflare` | Tier-1 everyday MCP control plane (`mcp.cloudflare.com/mcp`, Infisical `Agent Mesh & AI Tooling` `/cloudflare`); high operational freedom, hard anti-escalation ceiling, never in CI. |
| **`admin-`** | `admin-org-cloudflare-tokens` | `org` | Organization Admin (Tier 2) | Break-glass token provisioner (`cfat_*`, `30 days`, Infisical `Organization & Identity` `/admin/cloudflare` primary, `cf --profile org-admin` OAuth fallback) holding exclusively `Account API Tokens: Write` + `Account Settings: Read` + `Zone: Read`. |
| **`app-`** | `app-communications-notifications-api` | `platform` + `foundation` + `agent-mesh` | `communications/notifications` | Runtime Bearer token (`NOTIFICATIONS_API_KEY`) protecting `POST /api/notify` and `POST /api/notify/app-change`. |
| **`app-`** | `app-communications-notifications-webhooks` | `platform` | `communications/notifications` | Five channel-scoped Discord Incoming Webhooks (`DISCORD_WEBHOOK_*`); zero Bot Token exposure. |
| **`app-`** | `app-foundation-meta-webhook-hmac` | `foundation` + `platform` + `agent-mesh` | `identity/apps/meta` + `communications/meta` | Runtime HMAC secret (`META_APP_SECRET`) for `X-Hub-Signature-256` verification over `rawBody`. |
| **`bot-`** | `bot-foundation-discord-org-communications` | `foundation` + `agent-mesh` + `platform` | `identity/apps/discord/org-communications` | Discord Bot Token (`DISCORD_BOT_TOKEN`, bitfield `805325968`) for private `Operations` RBAC, audit logs, and future `communications/discord`. |
| **`sys-`** | `sys-platform-communications-meta-graph` | `platform` + `agent-mesh` | `communications/meta` *(Phase 6B)* | Meta Business System User Token (`META_SYSTEM_USER_TOKEN`) scoped strictly to WhatsApp HSM outbound and Instagram editorial publishing (never 1:1 DM, which belongs to `ecosystem/commercial/omnichannel`). |
| **`audit-`** | `audit-org-cloudflare-readonly` | `org` | Organization-wide | Optional read-only compliance token (`Account Settings: Read`, `Audit Logs: Read`, `Workers Metadata Read-Only`). |

---

## 4. Two Critical Architectural Nuances

### 4.1 Cloudflare Workflows Exception (`code: 10105`)
In Cloudflare's 2026 authorization model, standard Workers (like `tupynambalucas-communications-notifications`) deploy cleanly with strict Per-Worker **`Individual Workers Editor`**. However, Workers that declare **Cloudflare Workflows** (such as `tupynambalucas-identity-portal` with `pr-gate-evaluator`, or the future `tupynambalucas-communications-meta`) call `PUT /accounts/{account_id}/workflows/{workflow_name}`. Even though Cloudflare's OpenAPI spec lists `Individual Workers Editor`, the live Workflows backend rejects Per-Worker tokens with `workflows.api.error.authentication.not_entitled [code: 10105]` and requires Account-level **`Workers Scripts: Edit`** (or **`Workers Editor`**).

### 4.2 Tenant Zero Boundary for Meta Tokens (`platform/communications/meta` vs. `ecosystem/commercial/omnichannel`)
`sys-platform-communications-meta-graph` is intentionally capped at **outbound WhatsApp HSM campaigns** and **Instagram editorial publishing**. Conversational 1:1 customer messaging (WhatsApp Chat and Instagram DM, requiring `instagram_manage_messages` and per-tenant isolation) resides exclusively in `ecosystem/commercial/omnichannel` under `tenant_channels.access_token_secret_ref`.

---

## 5. Related Documentation

- [Token Taxonomy, Prefixes, and Organization Catalog](../reference/token-taxonomy-and-catalog.md)
- [Provisioning and Rotating Enterprise Tokens](../how-to-guides/provisioning-and-rotating-tokens.md)
- [Creating and Wiring Your First Service Token](../tutorials/creating-and-wiring-your-first-service-token.md)
