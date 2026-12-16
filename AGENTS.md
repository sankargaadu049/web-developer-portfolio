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

## Design
- The site is dark-only: colour, gradient, glow and font tokens live in `:root` of src/styles.css; components use those tokens. Why: one source for the look.
- Site copy and contact details live in src/lib/site-content.ts; page sections are one component each in src/components/site. Why: easy to swap content, clean structure.
- The 3D hero (src/components/site/HeroScene.tsx) uses React Three Fiber, is lazy-loaded behind ClientOnly, takes pointer input from window listeners, and stops rendering when off-screen. Why: SSR safety and Android performance. It fires the `nexora:scene-ready` window event that hides the Loader.
- The contact form goes through `submitContact` (src/lib/contact.functions.ts): store in `contact_submissions`, then `notifyOwner`. Why: every message must reach the owner.
