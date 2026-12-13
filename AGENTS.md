<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Page copy, prices, checkout links and image lists live in `src/lib/atlas-content.ts`; components only render them. Why: one place to change an offer.
- Images are CDN assets referenced through `src/assets/*.asset.json` pointers and loaded by name in `atlas-content.ts`. Why: keeps media out of the repo.
- Every checkout link renders through `BuyButton` (`src/components/landing/Landing.tsx`), which fires the pixel InitiateCheckout and carries `data-ic-*`. Why: ad tracking must match on every buy button.
- The GV Ads script in `__root.tsx` and `installAdOriginForwarding` (`src/lib/ad-origin.ts`) carry ad origin to the checkout; keep both when changing the page. Why: campaigns depend on them.
- No timers, countdowns, invented prices or scarcity claims; conversion copy states only what the offer really includes. Why: honest sales page.
