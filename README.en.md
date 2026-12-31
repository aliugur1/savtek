# SAVTEK

[Türkçe](README.md) | **English**

The website and admin panel I built for the Defence Technologies Society (Savunma Teknolojileri Topluluğu) at Konya Technical University.

[![SAVTEK promo video](docs/tanitim.gif)](docs/savtek-tanitim.mp4)

Click the image to watch the full video: [savtek-tanitim.mp4](docs/savtek-tanitim.mp4) (48 seconds, in Turkish).

## About the project

While I was in the Defence Technologies Society, we needed a site like this: one address that presents the teams, events and projects, and where new members can apply. So I built it.

Content on a society's site changes all the time, so I built the site together with an admin panel. Adding a team, an event, an announcement or a sponsor doesn't require touching the code; whatever is saved in the panel appears on the site.

## What's inside

- **Teams and events:** Each one has its own detail page with members, projects, schedule and speakers.
- **Application form:** Submitted applications arrive in the admin panel, where their status is tracked.
- **Admin panel:** Manages teams, events, people, sponsors, gallery, projects, announcements, applications and documents. Actions are logged.
- **Member panel:** Members sign in to reach the society's documents.
- **Dark theme and mobile layout.** The admin panel is desktop only.

The interface is in Turkish.

## Screenshots

The teams, people, events and applications shown are sample data.

| | |
| --- | --- |
| **Home page**<br>![Home page](docs/ekran/anasayfa.webp) | **Featured teams**<br>![Featured teams](docs/ekran/one-cikan-takimlar.webp) |
| **Teams**<br>![Teams](docs/ekran/takimlar.webp) | **Team detail**<br>![Team detail](docs/ekran/takim-detay.webp) |
| **Events**<br>![Events](docs/ekran/etkinlikler.webp) | **Application form**<br>![Application form](docs/ekran/basvuru.webp) |
| **Admin panel**<br>![Admin panel](docs/ekran/admin-panel.webp) | **Team management**<br>![Team management](docs/ekran/admin-takimlar.webp) |
| **Incoming applications**<br>![Incoming applications](docs/ekran/admin-basvurular.webp) | **Dark theme**<br>![Dark theme](docs/ekran/koyu-tema.webp) |

<details>
<summary>More screens</summary>

| | |
| --- | --- |
| **Intro section**<br>![Intro section](docs/ekran/tanitim.webp) | **About**<br>![About](docs/ekran/hakkimizda.webp) |
| **Event detail**<br>![Event detail](docs/ekran/etkinlik-detay.webp) | **Projects**<br>![Projects](docs/ekran/projeler.webp) |
| **Gallery**<br>![Gallery](docs/ekran/galeri.webp) | **People**<br>![People](docs/ekran/ekip.webp) |
| **Announcements**<br>![Announcements](docs/ekran/duyurular.webp) | **Admin login**<br>![Admin login](docs/ekran/admin-giris.webp) |
| **New team form**<br>![New team form](docs/ekran/admin-yeni-takim.webp) | **Event management**<br>![Event management](docs/ekran/admin-etkinlikler.webp) |
| **Activity log**<br>![Activity log](docs/ekran/admin-loglar.webp) | |

<img src="docs/ekran/mobil-anasayfa.webp" width="280" alt="Home page on a phone"> <img src="docs/ekran/mobil-takimlar.webp" width="280" alt="Teams on a phone">

</details>

## Built with

React 19, Vite 7, React Router 7, Framer Motion, Supabase (database, sign-in and file storage) and EmailJS (contact form).

## Setup

Requires Node.js 20.19 or later.

```bash
git clone https://github.com/aliugur1/savtek.git
cd savtek
npm ci
npm run dev
```

The site opens at `http://localhost:5173`.

### Demo mode

Without Supabase the site runs in demo mode and keeps everything in the browser's local storage. It starts empty; content is added from the panel.

| Panel | Address | Sign-in |
| --- | --- | --- |
| Admin panel | `/admin/login` | Any email and `admin123` |
| Member panel | `/giris` | `kaptan` and `kaptan123` |

These sign-ins are disabled once Supabase is connected.

### Using Supabase

1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor. The file can be run again safely.
2. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Create a user under Authentication and make them an admin:

```sql
insert into public.profiles (user_id, role)
select id, 'admin' from auth.users where email = 'admin@example.com'
on conflict (user_id) do update set role = 'admin';
```

## Environment variables

All of them are optional.

| Variable | Description |
| --- | --- |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | Supabase connection (demo mode if empty) |
| `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` | Contact form |
| `VITE_GA_TRACKING_ID` | Google Analytics; loaded only if the visitor accepts cookies |
| `VITE_ADMIN_PASSWORD` | Admin password in demo mode (default `admin123`) |

Values that start with `VITE_` are embedded in the built files and anyone can read them. Don't put a secret key or a real password there. The `.env` file is not committed.

## Deployment

`npm run build` builds the site into `dist/`. `vercel.json` is ready for Vercel, and `public/_headers` and `public/_redirects` for Netlify. If you use your own domain, change the addresses in `index.html`, `public/sitemap.xml` and `public/robots.txt`.

Detailed steps (in Turkish): [SETUP.md](SETUP.md)

## Project structure

| Folder | Contents |
| --- | --- |
| `src/pages/` | Site, member panel and admin panel pages |
| `src/components/` | Shared components |
| `src/lib/` | Data layer (Supabase or local storage) and theme |
| `src/styles/` | Page styles and theme variables |
| `supabase/` | Database schema and access rules |
| `docs/` | Promo video and screenshots |
