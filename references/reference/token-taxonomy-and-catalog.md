# Token Taxonomy, Prefixes, and Organization Catalog

Authoritative technical specification of token naming grammars, prefix semantics, TTL rotation windows, exact Cloudflare OpenAPI (`x-api-token-group`) permission sets, hard security ceilings, and the complete token catalog across `tupynambalucas-dev`.

---

## 1. Canonical Naming Grammar

Every organizational credential identifier MUST conform to the deterministic kebab-case grammar below:

```text
<prefix>-<repo-or-scope>-<context>[-<component>]-<role>
```

- **Cloudflare Worker / Pages DNS Label**: `<brand>-<context>[-<component>]` (`<= 45` chars recommended, RFC 1035 `[a-z0-9-]`, tagged with `["repo:<repo>", "context:<context>", "tier:edge"]`).
- **Cloudflare API Token Name**: `<= 48` chars, lowercase `[a-z0-9-]`.
- **GitHub Actions Secret Name**: `CLOUDFLARE_<CONTEXT>[_<COMPONENT>]_API_TOKEN` (uppercase snake_case, deterministic 1:1 mirror of the Bounded Context).

---

## 2. Prefix Specification and TTL Policy

| Prefix | Security Plane | Token Format / Provider | Standard TTL / Rotation | Allowed Storage Locations | Strictly Forbidden Locations |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **`ci-`** | CI/CD Deployment | Cloudflare Account Token (`cfat_*`) | **`90 days`** *(max `180 days`)* | Target repo GitHub Actions Secret + Infisical (`prod`, `dev`) | Unrelated repos, local agent MCP config |
| **`ops-`** | Interactive Ops / MCP Control Plane (Tier 1) | Cloudflare Account Token (`cfat_*`) *(or `cfut_*` only if Turnstile/Registrar requires User Token)* | **`90 days`** *(max `180 days`)* | Local `org/.env` + Infisical `Agent Mesh & AI Tooling` (`/cloudflare`) | GitHub Actions, production Workers, committed files |
| **`admin-`** | Break-Glass Token Provisioning (Tier 2) | Cloudflare Account Token (`cfat_*`) | **`30 days`** *(strict short TTL)* | Infisical `Organization & Identity` (`/admin/cloudflare`) — injected on-demand via `infisical run` (primary); `cf --profile org-admin` OAuth fallback | Ambient `.env`, MCP `launcher.cjs`, GitHub Actions |
| **`app-`** | Runtime Application / Service Auth | Hex Bearer, HMAC Secret, Turnstile Secret, Webhook URL, Ed25519 Key | **`180 days`** *(semi-annual)* | Cloudflare Worker Secrets + Infisical (+ caller CI only when needed) | Frontend bundles, public logs, committed `.env` |
| **`bot-`** | Chat / Guild Bot Identity | Discord Bot Token | **`180 days`** *(preventive; no native TTL)* | Local `org/.env` (`mcp-discord`), Infisical (`/communications/discord`), dedicated `communications/discord` Worker | Stateless `communications/notifications` Worker, GitHub Actions |
| **`sys-`** | External Business System User | Meta Business Portfolio System User Token | **`180 days`** *(preventive on `Never Expire`, or `60 days` expiring token)* | Local `org/.env` (`mcp-meta`), Infisical (`/communications/meta`), dedicated `communications/meta` Worker | Frontend bundles, `communications/notifications`, `omnichannel` tenant DB in plaintext |
| **`audit-`** | Read-Only Compliance & Telemetry | Cloudflare Account Token (`cfat_*`) | **`180 days`** | Compliance scanner / Infisical (`/security/audit`) | Any write-capable pipeline |

---

## 3. Cloudflare Token Inventory (`agent-mesh`, `foundation`, `platform/communications`, `docs`)

| Canonical Token Name | Repo / Bounded Context | Status | Type & TTL | Exact Permissions (Cloudflare UI / OpenAPI `x-api-token-group`) | Permission Ceiling (Allowed vs. Forbidden) | GitHub Secret & Infisical Path |
| :--- | :--- | :--- | :---: | :--- | :--- | :--- |
| **`ops-agent-mesh-mcp-cloudflare`** | `agent-mesh` (`plugin-cloudflare` / `mcp.cloudflare.com/mcp`) | Active | `cfat_*` / `90 days` | Full high-freedom operational matrix in [Section 4](#4-high-freedom-permission-profile-for-ops-agent-mesh-mcp-cloudflare). Client IP Filtering: `OFF`. | **High Operational Freedom** across 29 plugin skills. **FORBIDDEN**: `Account API Tokens: Write`, `Account Members: Write`, `Billing: Write`, `Account Settings: Write`, `Super Administrator`. | Local `org/.env` + Infisical `Agent Mesh & AI Tooling` `/cloudflare` *(never in CI)* |
| **`admin-org-cloudflare-tokens`** | `org` (`cf` CLI Tier-2 Admin via `cloudflare-token-admin-operator`) | Planned (Tier-2 Bootstrap) | `cfat_*` / `30 days` | **Account**: `Account API Tokens: Write`, `Account Settings: Read`. **Zone (`All zones`)**: `Zone: Read`. Client IP Filtering: `OFF`. | **Token Governance Only** (Infisical-first primary; `cf --profile org-admin` OAuth fallback). **FORBIDDEN**: direct Workers, DNS, R2, D1, Email, Members, or Billing mutations; never in `.env` or CI. | Infisical `Organization & Identity` (`f61e132a-5c83-4ef1-92af-52c469acecf5`) `/admin/cloudflare` (`prod` and `dev`) |
| **`ci-platform-communications-notifications-deploy`** | `platform/communications/notifications` (`tupynambalucas-communications-notifications`) | Active (Verified Green) | `cfat_*` / `90 days` | **Account**: `Account Settings: Read`. **Individual Worker (`tupynambalucas-communications-notifications`)**: `Individual Workers Editor`. **Zone (`tupynambalucas.dev`)**: `Zone: Read`, `Workers Routes: Write`. | **Strict Per-Worker Ceiling**: deploy/secrets/observability for this Worker only. **FORBIDDEN**: other Workers, R2, D1, KV, DNS, Email Admin, Tokens, Billing. | GitHub `platform`: `CLOUDFLARE_COMMUNICATIONS_NOTIFICATIONS_API_TOKEN`; Infisical `Platform Infrastructure` `/communications/notifications` (`prod`/`dev`) |
| **`ci-foundation-identity-portal-deploy`** | `foundation/identity/portal` (`tupynambalucas-identity-portal` + Workflow `pr-gate-evaluator`) | Active (Needs `Workers Scripts: Edit` for `code: 10105`) | `cfat_*` / `90 days` | **Account**: `Account Settings: Read`, **`Workers Scripts: Edit`** (or **`Workers Editor`**) *(required for `PUT /workflows/pr-gate-evaluator`)*. **Individual Worker (`tupynambalucas-identity-portal`)**: `Individual Workers Editor`. **Zone (`tupynambalucas.dev`)**: `Zone: Read`, `Workers Routes: Write`. | **Workers + Workflows Ceiling**: Portal deploy and Workflow registration. **FORBIDDEN**: R2, D1, DNS, Email, Pages, Zero Trust, Tokens, Billing. | GitHub `foundation`: `CLOUDFLARE_IDENTITY_PORTAL_API_TOKEN`; Infisical `Organization & Identity` `/portal` (`prod`/`dev`) |
| **`ci-docs-pages-deploy`** | `docs` (`tupynambalucas-docs` Pages) | Active | `cfat_*` / `90 days` | **Account**: `Account Settings: Read`, `Cloudflare Pages: Edit` (`Pages Write`). | **Pages-Only Ceiling**. **FORBIDDEN**: Workers, DNS, R2, D1, Email, Tokens, Billing. | GitHub `docs`: `CLOUDFLARE_PAGES_API_TOKEN`; Infisical `Platform Infrastructure` `/docs/pages` |
| **`ci-platform-communications-discord-deploy`** | `platform/communications/discord` (`tupynambalucas-communications-discord`) | Planned (Phase 6A) | `cfat_*` / `90 days` | **Account**: `Account Settings: Read` *(add `Workers Scripts: Edit` only for initial bootstrap or if Durable Objects/Workflows are declared)*. **Individual Worker (`tupynambalucas-communications-discord`)**: `Individual Workers Editor`. **Zone (`tupynambalucas.dev`)**: `Zone: Read`, `Workers Routes: Write`. | **Strict Per-Worker Ceiling** for `discord.tupynambalucas.dev`. **FORBIDDEN**: R2, D1, DNS, Email, other Workers, Tokens, Billing. | GitHub `platform`: `CLOUDFLARE_COMMUNICATIONS_DISCORD_API_TOKEN`; Infisical `Platform Infrastructure` `/communications/discord` (`prod`/`dev`) |
| **`ci-platform-communications-meta-deploy`** | `platform/communications/meta` (`tupynambalucas-communications-meta` + Workflows + R2) | Planned (Phase 6B) | `cfat_*` / `90 days` | **Account**: `Account Settings: Read`, **`Workers Scripts: Edit`** (or **`Workers Editor`**) *(required for pacing/scheduling Workflows)*, **`Workers R2 Storage: Edit`** *(scoped to `tupynambalucas-communications-meta-media` where supported)*. **Zone (`tupynambalucas.dev`)**: `Zone: Read`, `Workers Routes: Write`. | **Workers + Workflows + Media R2 Ceiling**. **FORBIDDEN**: D1, KV, DNS, Email, Pages, Zero Trust, Tokens, Billing. | GitHub `platform`: `CLOUDFLARE_COMMUNICATIONS_META_API_TOKEN`; Infisical `Platform Infrastructure` `/communications/meta` (`prod`/`dev`) |

---

## 4. High-Freedom Permission Profile for `ops-agent-mesh-mcp-cloudflare`

To give `@tupynambalucas-dev/plugin-cloudflare` (28 skills + `https://mcp.cloudflare.com/mcp` Code Mode) high operational freedom without recurring `HTTP 403` interruptions, configure `ops-agent-mesh-mcp-cloudflare` (`cfat_*`, `90 days`, Client IP Filtering `OFF`) with the exact groups below:

| Cloudflare Resource Scope | Granted Permission Groups (`x-api-token-group`) | Enabled Plugin Capabilities |
| :--- | :--- | :--- |
| **Account — Discovery & Telemetry** | `Account Settings: Read`, `Account Analytics: Read`, `Audit Logs: Read` | Automatic `accountId` resolution (`whoami`), analytics queries, change auditing. |
| **Account — Compute & Messaging** | `Workers Scripts: Edit` (`Workers Admin`), `Workers Tail: Read`, `Workers Observability: Edit`, `Cloudflare Pages: Edit`, `Queues: Edit` | Full Workers V2 lifecycle (create, rename in-place, tag, deploy), Workflows, Pages, Queues, logs, and traces. |
| **Account — Data & Storage** | `Workers R2 Storage: Edit`, `D1: Edit`, `Workers KV Storage: Edit` | R2 buckets, D1 SQL databases and migrations, KV namespaces. |
| **Account — Email & Edge Protection** | `Email Routing Addresses: Edit`, `Email Sending: Edit`, `Turnstile Sites: Edit` *(use optional `ops-agent-mesh-turnstile-user` `cfut_*` only if a Turnstile endpoint rejects `cfat_*`)* | Email Sending domain onboarding, Email Routing destination addresses, Turnstile widgets. |
| **Account — Cloudflare One / Zero Trust** | `Access: Apps and Policies: Edit`, `Cloudflare Tunnel: Edit`, `Zero Trust: Read` | Access policies and `cloudflared` tunnels (`cloudflare-one` skill). |
| **Zone (`tupynambalucas.dev` or `All zones`)** | `Zone: Read`, `Zone Settings: Edit`, `DNS: Edit`, `Workers Routes: Edit`, `Email Routing Rules: Edit`, `SSL and Certificates: Edit`, `Cache Purge: Purge`, `Zone WAF: Edit` | DNS records (SPF/DKIM/DMARC/Custom Domains), Email Routing rules, Worker routes, TLS, cache purges, and WAF rulesets. |

### Hard Security Ceiling (Permanently Denied to `ops-agent-mesh-mcp-cloudflare`)
1. `Account API Tokens: Write` (prevents privilege self-escalation).
2. `Account Members: Write` and `Super Administrator` (prevents account takeover).
3. `Billing: Write` (prevents financial mutations).
4. `Account Settings: Write` (strictly `Read` only).

---

## 5. Runtime, Bot, and External API Token Inventory (`platform/communications`, `foundation`, `agent-mesh`)

| Canonical Token Name | Consumers | Status | Rotation Cadence | Exact Scopes / Capabilities | Permission Ceiling (Allowed vs. Forbidden) | Infisical Path & Env Var |
| :--- | :--- | :--- | :---: | :--- | :--- | :--- |
| **`app-communications-notifications-api`** | `communications/notifications`, `foundation` (`deploy-portal.yml`), `mcp-communications` | Pending | `180 days` | 64-char hex Bearer secret for `POST /api/notify` and `POST /api/notify/app-change`. | **Alert Dispatch Only**. **FORBIDDEN**: Cloudflare API or Discord Bot REST access. | `/communications/notifications` (`NOTIFICATIONS_API_KEY`) |
| **`app-communications-notifications-turnstile`** | `communications/notifications` (`POST /api/contact`) | Pending | `180 days` | Server-side Turnstile `siteverify` secret. | **Anti-Bot Verification Only**. | `/communications/notifications` (`TURNSTILE_SECRET_KEY`) |
| **`app-communications-notifications-webhooks`** | `communications/notifications` -> Discord `tupynambalucas.dev` | Pending | `180 days` | 5 channel-scoped Incoming Webhook URLs (`#contact-inbox`, `#identity-alerts`, `#pull-requests`, `#security-gates`, `#deployments`). | **Write-Only Per-Channel Embeds**. **FORBIDDEN**: reading history, listing channels, RBAC mutations, or holding a Bot Token. | `/communications/notifications` (`DISCORD_WEBHOOK_{CONTACT,IDENTITY,PRS,SECURITY,DEPLOYS}`) |
| **`bot-foundation-discord-org-communications`** | `foundation/identity/apps/discord/org-communications`, `mcp-discord`, future `communications/discord` | Pending | `180 days` | Onboarding: **"Build a bot"**. Bitfield `805325968` (`MANAGE_CHANNELS`, `VIEW_AUDIT_LOG`, `VIEW_CHANNEL`, `SEND_MESSAGES`, `EMBED_LINKS`, `MANAGE_ROLES`, `MANAGE_WEBHOOKS`). `Public Bot: OFF`, Privileged Intents `OFF`, `Guild Install` only. | **Scoped Guild Ops** (`DISCORD_ALLOWED_GUILDS`). **FORBIDDEN**: `Administrator`, `Kick/Ban`, `Manage Guild`, `Message Content Intent`, injection into `notifications/`. | `/communications/discord` (`DISCORD_BOT_TOKEN`, `DISCORD_GUILD_ID`) |
| **`app-platform-communications-discord-interactions`** | `platform/communications/discord` | Planned (Phase 6A) | Tied to App | Ed25519 signature verification (`X-Signature-Ed25519`) for HTTP Interactions. | **Inbound Verification Only**. | `/communications/discord` (`DISCORD_APPLICATION_ID`, `DISCORD_PUBLIC_KEY`) |
| **`bot-foundation-discord-community`** | `foundation/identity/apps/discord/community-bot`, `communications/discord` | Planned (Phase 6A, Optional) | `180 days` | Public `Community` category scopes (onboarding, roles, threads, events, AutoMod). | **Public Community Only**. **FORBIDDEN**: private `Operations` category access, `Administrator`. | `/communications/discord` (`DISCORD_BOT_TOKEN_COMMUNITY`) |
| **`sys-platform-communications-meta-graph`** | `mcp-meta`, future `platform/communications/meta` | Planned (Phase 6B) | `180 days` *(or `60 days`)* | **WhatsApp**: `whatsapp_business_management`, `whatsapp_business_messaging`. **Instagram**: `instagram_basic`, `instagram_content_publish`, `pages_show_list`, `pages_read_engagement`. | **Outbound HSM & Editorial Only**. **FORBIDDEN**: `ads_management`, `pages_manage_ads`, `business_management`, `instagram_manage_messages` (1:1 DM belongs exclusively to `ecosystem/commercial/omnichannel`). | `/communications/meta` (`META_SYSTEM_USER_TOKEN`) |
| **`app-foundation-meta-webhook-hmac`** | `foundation/identity/apps/meta/<slug>`, `mcp-meta`, `communications/meta` | Planned (Phase 6B) | `180 days` | `X-Hub-Signature-256` verification over `rawBody` and `GET /debug_token`. | **Webhook Signature & Token Debug Only**. **FORBIDDEN**: frontend exposure or logging. | `/communications/meta` (`META_APP_SECRET`, `META_APP_ID`, `META_WABA_ID`, `META_PHONE_NUMBER_ID`, `META_IG_USER_ID`) |
| **`app-platform-communications-meta-verify`** | `platform/communications/meta` (`GET /webhook`) | Planned (Phase 6B) | `180 days` | Random 32+ byte `hub.verify_token` for Meta webhook challenge handshake. | **Webhook Handshake Only**. | `/communications/meta` (`META_WEBHOOK_VERIFY_TOKEN`) |

---

## 6. Related Documentation

- [Token Planes, Prefixes, and DDD Boundaries](../explanation/token-planes-prefixes-and-ddd-boundaries.md)
- [Provisioning and Rotating Enterprise Tokens](../how-to-guides/provisioning-and-rotating-tokens.md)
- [Creating and Wiring Your First Service Token](../tutorials/creating-and-wiring-your-first-service-token.md)
