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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- The site is a 1:1 port of the original LeFul repo (CRA + Bootstrap 5); ported pages live in src/legacy as .jsx with original markup/inline styles — keep them identical, do not restyle with Tailwind.
- Each legacy page is mounted by a thin route file in src/routes that only renders it; why: TanStack file routing with the legacy markup untouched.
- Legacy pages import Link/useLocation from @/lib/legacy-router (react-router-style adapter over TanStack Router); why: react-router is not allowed on this stack.
- Bootstrap CSS, legacy global.css and a11y-overrides.css load as <link>s in __root head; Bootstrap JS loads in a useEffect; why: SSR-safe.
- Course module pages (modulo*gc) use ssr: false; why: epubjs is browser-only.
- Contact form keeps calling the existing external Supabase edge function `resend-email` via VITE_LEFUL_SUPABASE_PUBLISHABLE_KEY; why: preserve the existing email service.
- The LeFul Design System lives at /admin/design-system (src/legacy/pages/DesignSystem.jsx), built with Bootstrap classes and the brand colors from a11y-overrides.css; why: same styling stack as the rest of the site, copyable to other projects.
- Lovable Cloud owns email/password auth and private profiles; protected pages live under src/routes/_authenticated and profile reads/writes use requireSupabaseAuth server functions; why: route guards alone do not protect data.
- Brand graphics (textures, dividers, shapes, badges) are .lf-* classes in a11y-overrides.css; why: plain CSS reusable with Bootstrap in other projects.
- a11y-overrides.css resets visibility on .navbar-collapse; why: Tailwind v4's .collapse utility (visibility: collapse) hid Bootstrap's navbar links.

- Scope page-family Bootstrap visual extensions in BrandPages.css via pageAppearance on the root content wrapper; why: personalise legacy pages without altering their business logic or leaking generic selectors.
- Use open numbered service sheets, two-column project galleries, editorial publication rows and an integrated contact notice in BrandPages.css; why: preserve a common LeFul vocabulary without generic boxed cards or changing editorial data.
- Keep supplied brand media as descriptive CDN asset pointers in src/assets; use the official identity pointer for the Home brand showcase and derive the favicon from it; why: preserve reusable originals without large repo binaries.
- Share IdentityManual between public /identidade-visual and the administrative manual, omitting internal links with publicView; why: one source of brand guidelines without exposing administrative navigation.
- Never use automatic word hyphenation in site copy; adjust line width and layout instead; why: preserve the owner's whole-word editorial requirement.
- Content managers use separate public.servicos, public.projetos and public.academy_itens tables with section-specific validated JSON content; why: preserve each legacy block's structure while allowing editorial CRUD without duplicating its presentation.
- All /admin children and content writes verify public.user_roles admin permission; public readers explicitly filter published rows and RLS enforces the same boundary; why: login alone must never grant editorial access or expose drafts.
- Public content routes use loader-backed Query reads; mutations invalidate both admin and public keys; why: edits must persist and appear on the next public navigation without reseeding deleted content.
- Institutional text sets live in public.page_texts, one per page, and are update-only through the existing admin text editor; why: headings and CTAs must not be duplicated, reordered or deleted like catalog items.
- Courses use public.courses/course_units/course_lessons and loader-backed Query reads; immutable slugs preserve enrolments and unit progress. Legacy Janelas addresses redirect to /academy/cursos; why: editable teaching content without broken learner history.
- Internal pages get colour rhythm (orange/blue surfaces, brand-photo heroes, triangle/dot shapes) only through BrandPages.css page scopes; why: match the Home's energy without touching legacy markup.
- Account portals: /minha-conta is the post-login hub for every role; clients (role `client`) are created only by admins via supabaseAdmin in portal.functions.ts, students self-register at /cadastro; why: client accounts are contracted work, students are open enrolment.
- Slide decks are one jsonb array in public.slide_decks validated by slideDeckSchema and sanitised with sanitizeSlideHtml; why: free-form formatting without a new editor dependency.
- Render legacy pictograms through FlatIcons (Lucide aliases) and failed editorial images through BrandImage; why: one flat family and explicit missing-media feedback without changing CMS icon identifiers.
- Catalog detail routes use title--id URLs, resolve by immutable id, and read the same published Query data as their listings; why: edits remain live and title changes do not break incoming links.
- Scope legacy course CSS beneath .lf-gc and service-list CSS beneath .servicos-page; why: route styles remain loaded after navigation and must not change unrelated pages.

- Store public site media and restricted editorial media in separate private buckets; only site-media has an anonymous signer, while restricted-media requires authenticated RLS; why: reserving an item must not expose attachments.
- Client deliverables use client_files metadata with project ownership and short-lived signed downloads; why: customers only receive their own files.
- Word/EPUB conversion runs in browser events with Mammoth and JSZip, sanitized XHTML and EPUB3 navigation; why: keep document bytes local until the administrator explicitly saves them.
- Contact submissions persist to contact_messages before optional external email notification; why: missing email configuration must not lose requests.
- Sanitize formatted lesson and slide text with an explicit tag/attribute/style allowlist; why: preserve formatting without script execution.
- BrandFoundations shares both manuals; BrandSystem.css scopes --lf-brand-* tokens to them to preserve other pages.
