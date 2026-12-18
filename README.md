# Kingsland Distributors

Website for [kingslanduganda.com](https://www.kingslanduganda.com), built with Next.js and deployed on Vercel.

## Layout

| Path | Contents |
|---|---|
| `kingsland-next/` | The website |
| `docs/` | Planning notes (`REBUILD_PLAN.md` is historical) |

## Development

Requires Node.js 20.9+ and pnpm.

```bash
cd kingsland-next
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint
pnpm build
```

Environment variables go in `kingsland-next/.env.local`. See `kingsland-next/CLAUDE.md` for the list and for project conventions.

## Known issue

The contact form validates messages but does not send them yet (`kingsland-next/src/actions/contact.ts`).
