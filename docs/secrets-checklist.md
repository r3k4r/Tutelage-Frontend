# Passwords and keys checklist

For anyone who starts or returns to work on Tutelage. Both repositories are public, so anything committed can be read by everyone, even after it is deleted.

## Before you start

- [ ] Ask the project owner whether any password or key is due to be replaced, and who holds each account.
- [ ] Check that you can open Vercel (frontend), the backend host, Neon (database), Google Cloud (analytics), Cloudflare (domain and files) and Resend (email).
- [ ] Remove access for people who have left, including dashboard admins.

## Where secrets live

Only in the hosting settings and in your own `.env` files, which git ignores. `.env.example` lists variable names, never values.

| Secret | Used by | Replace it in |
| --- | --- | --- |
| `JWT_SECRET` | Frontend and backend; must be the same in both | Vercel and the backend host |
| `SESSION_SECRET` | Backend | Backend host |
| `DATABASE_URL` or `DB_*` | Backend | Neon, then the backend host |
| `GOOGLE_*` | Backend, visitor numbers | Google Cloud, then the backend host |
| `R2_*` | Backend, uploaded files | Cloudflare, then the backend host |
| `RESEND_API_KEY` | Backend, emails | Resend, then the backend host |

## Before every push

- [ ] Read the diff. No passwords, key files, cookies or full connection strings, including in comments and examples.

## If a secret is ever committed

1. Replace it first. Deleting the file is not enough: it stays in the git history.
2. Put the new value in the hosting settings straight away, or the live site stops working.
3. Check that login, resources and the analytics page still work.
4. Then remove it from the code.
