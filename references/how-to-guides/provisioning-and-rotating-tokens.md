# Provisioning and Rotating Enterprise Tokens

Task-focused operational recipes for creating, configuring, scoping, and rotating tokens across `agent-mesh`, `foundation`, `platform/communications/`, and `docs` without downtime or secret leakage.

---

## 1. Provision a `ci-*` Cloudflare Worker Deploy Token

Use this recipe whenever onboarding a new Worker in `platform/communications/*`, `foundation/identity/*`, or `ecosystem/*`.

1. **Derive the canonical names** from `<repo>/<context>/<component>`:
   - Cloudflare Worker DNS label (`<= 45` chars): `tupynambalucas-<context>[-<component>]`.
   - Cloudflare Token Name (`<= 48` chars): `ci-<repo>-<context>[-<component>]-deploy`.
   - GitHub Actions Secret: `CLOUDFLARE_<CONTEXT>[_<COMPONENT>]_API_TOKEN`.
2. **Create an Account-Owned API Token (`cfat_*`)** in the Cloudflare Dashboard (`Manage Account -> Account API Tokens -> Create Token -> Create Custom Token`):
   - **Expiration**: `90 days`.
   - **Client IP Address Filtering**: Leave empty (`All IP addresses allowed` — required for GitHub Actions runners).
   - **Account (`Entire tupynambalucas.dev account`)**: `Account Settings: Read`.
   - **Worker Permission**:
     - If the Worker **does NOT declare Cloudflare Workflows**: add **`Individual Worker (<worker-name>) -> Individual Workers Editor`**.
     - If the Worker **declares Cloudflare Workflows** (e.g., `tupynambalucas-identity-portal` or future `tupynambalucas-communications-meta`): add **`Account -> Workers Scripts: Edit`** (or **`Workers Editor`**) in addition to `Account Settings: Read` to avoid `workflows.api.error.authentication.not_entitled [code: 10105]`.
     - If the Worker **declares R2 buckets** (e.g., `tupynambalucas-communications-meta`): add **`Account -> Workers R2 Storage: Edit`**.
   - **Zone (`tupynambalucas.dev`)** *(when Custom Domains or Routes exist)*: `Zone: Read` and `Workers Routes: Write`.
3. **Store in Infisical first** (both `prod` and `dev` environments under the Bounded Context folder, e.g., `/communications/notifications` or `/portal`).
4. **Store in GitHub Actions** via `gh secret set` (passing via stdin or file, never echoing plaintext in terminal logs):
   ```bash
   gh secret set CLOUDFLARE_<CONTEXT>_<COMPONENT>_API_TOKEN --repo tupynambalucas-dev/<repo>
   ```
5. **Verify live deployment** with `gh workflow run <deploy-workflow>.yml -R tupynambalucas-dev/<repo> --ref main` and confirm `HTTP 200` on `/api/health`.

---

## 2. Configure the High-Freedom `ops-agent-mesh-mcp-cloudflare` Token

Use this recipe to configure or refresh the local Cloudflare Code Mode MCP token used by `@tupynambalucas-dev/plugin-cloudflare`.

1. Create or edit **`ops-agent-mesh-mcp-cloudflare`** as an Account-Owned API Token (`cfat_*`) with **`90 days`** expiration and **Client IP Address Filtering: OFF** (`mcp.cloudflare.com/mcp` rejects IP-filtered tokens).
2. Grant the exact operational permission groups documented in [Section 4 of Token Taxonomy and Catalog](../reference/token-taxonomy-and-catalog.md#4-high-freedom-permission-profile-for-ops-agent-mesh-mcp-cloudflare).
3. **Verify the Hard Ceiling before clicking Save**: confirm that `Account API Tokens: Write`, `Account Members: Write`, `Billing: Write`, and `Account Settings: Write` are **NOT** selected.
4. Save the token exclusively in Infisical (`Agent Mesh & AI Tooling` -> `/cloudflare`) and local `org/.env`. **Never** add it to any GitHub repository secret.
5. Verify identity via `cloudflare` MCP `whoami` (expected output: `{"id":"account:<ACCOUNT_ID>","name":"tupynambalucas.dev"}`).

---

## 2B. Provision Tokens via `cf` CLI Using Tier-2 Infisical-First Auth (`admin-org-cloudflare-tokens`)

Use this recipe to let Org Admins (and human-approved agent sessions via `cloudflare-token-admin-operator`) create, update, roll, or delete Cloudflare Account API Tokens from the terminal without touching the Dashboard:

1. **Install official `cf` CLI** (never via Scoop/Chocolatey due to Cloud Foundry naming collision):
   ```bash
   npm install --global cf
   cf telemetry disable
   ```
2. **Primary Mode (Infisical-First Break-Glass)**:
   - Create `admin-org-cloudflare-tokens` (`cfat_*`, `30 days` TTL, IP Filtering `OFF`) with **only** `Account -> Account API Tokens: Write`, `Account -> Account Settings: Read`, and `Zone (All zones) -> Zone: Read`.
   - Save it under Infisical project **`Organization & Identity`** (`f61e132a-5c83-4ef1-92af-52c469acecf5`) -> `/admin/cloudflare` (`prod`) as `CLOUDFLARE_API_TOKEN` (alongside `CLOUDFLARE_ACCOUNT_ID`). Never store it in `.env`.
   - Execute commands on-demand:
     ```bash
     infisical run --projectId f61e132a-5c83-4ef1-92af-52c469acecf5 --env prod --path /admin/cloudflare -- cf accounts tokens list
     ```
3. **Fallback Mode (Interactive OAuth Profile — Non-Token Operations)**:
   - Unset ambient `CLOUDFLARE_API_TOKEN` in a clean subshell and run `cf auth create org-admin`. Note that `cf v0.15.0` OAuth scopes do not include `account_api_tokens:write`, so Tier-2 Infisical injection (`admin-org-cloudflare-tokens`) is required for `cf accounts tokens *` lifecycle operations.
4. **Zero-Leak Rule**: Always preview with `--dry-run`, obtain explicit human approval, capture `result.value` strictly in memory, and pipe directly to `infisical secrets set` and `gh secret set` without echoing plaintext.

---

## 3. Isolate `bot-*` Discord Tokens from `app-*` Webhooks

Use this recipe when wiring Discord notifications and guild automation.

1. Create the bot identity declaratively in `foundation/identity/apps/discord/<app-slug>/{manifest.json,description.md,README.md}` first.
2. In the Discord Developer Portal, select **"Build a bot"** on onboarding (never Discord Social SDK or Activities), and configure `Public Bot: OFF`, all 3 Privileged Gateway Intents `OFF`, and `Guild Install` only.
3. Invite the bot with canonical `ops` bitfield **`805325968`** (`MANAGE_CHANNELS`, `VIEW_AUDIT_LOG`, `VIEW_CHANNEL`, `SEND_MESSAGES`, `EMBED_LINKS`, `MANAGE_ROLES` for `PUT /channels/{id}/permissions/{overwrite}`, and `MANAGE_WEBHOOKS` — never `Administrator` or `Manage Guild`).
4. Store `DISCORD_BOT_TOKEN` (`bot-foundation-discord-org-communications`) and `DISCORD_GUILD_ID` **only** in Infisical (`/communications/discord`) and local `org/.env` for `@tupynambalucas-dev/mcp-discord` (and future `platform/communications/discord` in Phase 6A).
5. Use `@tupynambalucas-dev/mcp-discord` to provision the private `Operations` category (`denyEveryoneView: true` with bot self-lockout prevention), channels, and **five channel-scoped Incoming Webhooks** (`app-communications-notifications-webhooks`).
6. Inject **only** the `DISCORD_WEBHOOK_*` URLs, `NOTIFICATIONS_API_KEY` (`app-communications-notifications-api`), and `TURNSTILE_SECRET_KEY` into `tupynambalucas-communications-notifications`. Never inject `DISCORD_BOT_TOKEN` into `notifications/`.

---

## 4. Provision `sys-*` Meta Tokens for `platform/communications/meta` (Phase 6B)

Use this recipe when enabling WhatsApp HSM outbound campaigns and Instagram editorial publishing.

1. Declare the Meta App manifest in `foundation/identity/apps/meta/<app-slug>/` with live compliance URLs (`https://identity-portal.tupynambalucas.dev/{terms,privacy,data-deletion}`).
2. In Meta Business Portfolio, create a dedicated **System User** (`sys-platform-communications-meta-graph`) and assign only the corporate WhatsApp Business Account (WABA) and Instagram Business Account assets.
3. Generate the System User Token with strictly scoped permissions:
   - WhatsApp: `whatsapp_business_management`, `whatsapp_business_messaging`.
   - Instagram: `instagram_basic`, `instagram_content_publish`, `pages_show_list`, `pages_read_engagement`.
   - **Verify exclusions**: do NOT grant `ads_management`, `pages_manage_ads`, `business_management`, or `instagram_manage_messages` (1:1 DM belongs to `ecosystem/commercial/omnichannel`).
4. Store `META_SYSTEM_USER_TOKEN`, `META_APP_SECRET` (`app-foundation-meta-webhook-hmac`), `META_WEBHOOK_VERIFY_TOKEN` (`app-platform-communications-meta-verify`), and asset IDs in Infisical (`/communications/meta`).
5. Validate token metadata with `@tupynambalucas-dev/mcp-meta` (`meta_debug_token`) before enabling production dispatches.

---

## 5. Zero-Downtime Rotation and Legacy Secret Removal

Execute this 5-step sequence every **`90 days`** (`ci-*`, `ops-*`) or **`180 days`** (`app-*`, `bot-*`, `sys-*`, `audit-*`):

1. **Create or roll** the replacement token with the exact canonical name, scopes, and TTL.
2. **Update Infisical first** (`prod` and `dev`), then update the target GitHub Actions secret or Cloudflare Worker Secret (`wrangler secret put`).
3. **Run live verification** (`workflow_dispatch` for `ci-*`, `whoami` for `ops-*`, `GET /api/health` for `app-*`, `meta_debug_token` for `sys-*`).
4. **Delete any legacy generic secret** (such as `CLOUDFLARE_API_TOKEN`) **only after** the new atomic secret passes a live run:
   ```bash
   gh secret delete CLOUDFLARE_API_TOKEN --repo tupynambalucas-dev/<repo>
   ```
5. **Revoke the superseded token** in the provider dashboard (Cloudflare, Discord, or Meta) immediately after live confirmation.

---

## 6. Related Documentation

- [Token Taxonomy, Prefixes, and Organization Catalog](../reference/token-taxonomy-and-catalog.md)
- [Token Planes, Prefixes, and DDD Boundaries](../explanation/token-planes-prefixes-and-ddd-boundaries.md)
- [Creating and Wiring Your First Service Token](../tutorials/creating-and-wiring-your-first-service-token.md)
