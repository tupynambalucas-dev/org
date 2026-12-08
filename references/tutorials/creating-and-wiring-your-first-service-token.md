# Creating and Wiring Your First Service Token

This hands-on tutorial walks you step-by-step through onboarding a new Layer-3 Bounded Context (`platform/communications/discord`) with an enterprise-compliant token lifecycle: deriving the canonical names, selecting the right prefix and permissions, vaulting secrets in Infisical, wiring GitHub Actions, and verifying a live deployment with zero plaintext leakage.

---

## Prerequisites

- Access to the Cloudflare Dashboard for account `tupynambalucas.dev`.
- Access to Infisical Cloud (`Platform Infrastructure` project) and `gh` CLI authenticated to `tupynambalucas-dev`.
- Familiarity with the six credential prefixes documented in [Token Planes, Prefixes, and DDD Boundaries](../explanation/token-planes-prefixes-and-ddd-boundaries.md).

---

## Step 1: Identify the Bounded Context and Derive Canonical Names

Suppose you are deploying the new workspace `platform/communications/discord` (`@tupynambalucas-dev/communications-discord`).

Apply the deterministic DNS + DDD Dual-Mapping rules:
- **Repository**: `platform`
- **Layer-2 Context**: `communications`
- **Layer-3 Component**: `discord`
- **Cloudflare Worker Name (`<= 45` chars)**: `tupynambalucas-communications-discord` (`37` chars)
- **Cloudflare CI Token Name (`<= 48` chars)**: `ci-platform-communications-discord-deploy` (`41` chars)
- **GitHub Actions Secret Name**: `CLOUDFLARE_COMMUNICATIONS_DISCORD_API_TOKEN`
- **Infisical Vault Folder**: `Platform Infrastructure` -> `/communications/discord` (`prod` and `dev`)

Notice how every artifact shares the exact same semantic coordinates (`platform` -> `communications` -> `discord`).

---

## Step 2: Choose the Prefix and Permission Ceiling

Because this token is used exclusively by GitHub Actions to deploy a Cloudflare Worker:
1. Its prefix MUST be **`ci-`** (not `ops-`, not `app-`).
2. Its type MUST be a **Cloudflare Account-Owned API Token (`cfat_*`)** with **`90 days`** expiration and **Client IP Address Filtering: OFF**.
3. Check whether `wrangler.jsonc` declares Cloudflare Workflows:
   - **No Workflows**: use strict Per-Worker **`Individual Worker (tupynambalucas-communications-discord) -> Individual Workers Editor`**.
   - **Has Workflows**: add **`Account -> Workers Scripts: Edit`** to prevent `workflows.api.error.authentication.not_entitled [code: 10105]`.
4. Add **`Account -> Account Settings: Read`** and **`Zone (tupynambalucas.dev) -> Zone: Read, Workers Routes: Write`** for the Custom Domain `discord.tupynambalucas.dev`.

---

## Step 3: Vault the Token in Infisical and GitHub Actions

1. Generate `ci-platform-communications-discord-deploy` in the Cloudflare Dashboard.
2. Save the secret value in Infisical (`Platform Infrastructure` -> `/communications/discord`, both `prod` and `dev`) under the key `CLOUDFLARE_COMMUNICATIONS_DISCORD_API_TOKEN`.
3. Register the same secret in the `tupynambalucas-dev/platform` repository without echoing plaintext into shell history:
   ```bash
   gh secret set CLOUDFLARE_COMMUNICATIONS_DISCORD_API_TOKEN --repo tupynambalucas-dev/platform
   ```

---

## Step 4: Wire the GitHub Actions Deploy Workflow

In `platform/.github/workflows/deploy-discord.yml`, pin `cloudflare/wrangler-action` by full commit SHA and reference only the atomic secret:

```yaml
- name: Deploy Discord Worker via Wrangler Action
  uses: cloudflare/wrangler-action@953926a2e2182532811c01a25e53647d93bf07c0 # v4.1.3
  with:
    apiToken: ${{ secrets.CLOUDFLARE_COMMUNICATIONS_DISCORD_API_TOKEN }}
    accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
    workingDirectory: "communications/discord"
    packageManager: "pnpm"
    command: deploy
```

---

## Step 5: Wire Runtime and Bot Credentials Separately

Do **not** reuse your `ci-` token for runtime traffic or Discord API calls. Instead, keep runtime planes strictly isolated:
- **`bot-foundation-discord-org-communications`** (`DISCORD_BOT_TOKEN`): stored in Infisical `/communications/discord` and uploaded as a Cloudflare Worker Secret (`wrangler secret put DISCORD_BOT_TOKEN`) — never stored in GitHub Actions.
- **`app-platform-communications-discord-interactions`** (`DISCORD_PUBLIC_KEY`, `DISCORD_APPLICATION_ID`): used strictly for Ed25519 signature verification on inbound HTTP Interactions.

---

## Step 6: Trigger and Verify Live Deployment

1. Dispatch the workflow on `main`:
   ```bash
   gh workflow run deploy-discord.yml --repo tupynambalucas-dev/platform --ref main
   ```
2. Watch the run until green (`gh run watch --exit-status`).
3. Verify the live endpoint (`GET https://discord.tupynambalucas.dev/api/health`) returns `HTTP 200`.
4. Confirm zero plaintext secrets exist in `git status` or tracked `.env*` files (only `.dev.vars.example` with `<YOUR_VARIABLE_NAME>` placeholders may be committed).

---

## Next Steps

- Review all six prefixes and organization-wide token inventories in [Token Taxonomy, Prefixes, and Organization Catalog](../reference/token-taxonomy-and-catalog.md).
- Follow the rotation playbook every 90/180 days in [Provisioning and Rotating Enterprise Tokens](../how-to-guides/provisioning-and-rotating-tokens.md).
