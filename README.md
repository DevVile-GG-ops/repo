# MASINI HUNEDOARA

Platformă responsive pentru anunțuri auto din județul Hunedoara, cu catalog public, filtre, pagini de detalii, contact telefonic/WhatsApp și dashboard protejat pentru administrator.

## Tehnologii

- React + TypeScript + Vite
- Tailwind CSS v4
- TanStack Start / TanStack Router (impus de mediul proiectului; nu React Router DOM)
- Supabase JS, Auth, Postgres, Storage și Row Level Security
- Lucide React
- Vitest

> Interfața și logica Supabase sunt separate în `src/pages`, `src/components`, `src/hooks` și `src/lib`. Configurația Vite a acestui proiect folosește integrarea TanStack Start a mediului Lovable; nu este un proiect React Router DOM independent, așa cum cerea brief-ul inițial.

## 1. Instalare locală

Cerință recomandată: Node.js 22 LTS și npm.

```bash
npm install
cp .env.example .env.local
```

Completează `.env.local`:

```env
VITE_SUPABASE_URL=https://proiectul-tau.supabase.co
VITE_SUPABASE_ANON_KEY=cheia_publishable_sau_anon
VITE_SITE_URL=https://domeniul-tau.ro
```

Cheia `service_role` nu trebuie adăugată niciodată în `.env.local`, în cod sau în browser.

## 2. Configurare Supabase

### Creează contul unic de administrator

1. Deschide proiectul Supabase → **Authentication → Users → Add user**.
2. Creează utilizatorul `krewgamer1alt@gmail.com` cu parola inițială aleasă de proprietar.
3. Confirmă adresa din panou sau marchează utilizatorul drept confirmat.
4. Parola nu este inclusă în repository, în SQL sau în frontend. Poate fi schimbată ulterior din Supabase Auth.

### Rulează scriptul bazei de date

Deschide **SQL Editor**, lipește conținutul integral din `database/setup.sql` și rulează-l. Scriptul creează:

- `public.cars` — toate informațiile anunțului;
- `public.car_images` — fotografiile și ordinea lor;
- `public.user_roles` — rolurile, separat de profilul utilizatorului;
- funcția protejată `has_role`;
- bucket-ul Storage `car-images`, cu limită de 8 MB și formate JPEG/PNG/WebP;
- politici RLS: vizitatorii citesc doar anunțuri publicate; numai rolul `admin` poate modifica datele;
- rolul `admin` exclusiv pentru adresa de mai sus.

Dacă scriptul spune că utilizatorul nu există, creează întâi contul în Authentication și rulează scriptul din nou. Scriptul poate fi rulat repetat.

Fotografiile au URL public pentru afișare în catalog, însă încărcarea, modificarea și ștergerea fișierelor sunt permise numai administratorului autentificat.

## 3. Pornire și compilare

```bash
npm run dev
npx vite build
```

Serverul local afișează adresa în terminal. Nu sunt necesare comenzi CLI Lovable pentru dezvoltarea obișnuită, dar configurația TanStack Start din acest repository trebuie păstrată.

## 4. Administrarea anunțurilor

1. Apasă **ALT + G** pe orice pagină.
2. Introdu e-mailul și parola contului Supabase.
3. După verificarea rolului `admin`, se deschide `/admin`.

Dashboard-ul permite:

- adăugare și editare nelimitată de anunțuri;
- publicare și retragere;
- marcarea drept disponibilă sau vândută;
- modificarea prețului, descrierii și tuturor specificațiilor;
- încărcarea mai multor fotografii în Supabase Storage;
- ștergerea fotografiilor și alegerea fotografiei principale;
- ștergerea anunțului împreună cu fotografiile;
- statistici pentru anunțuri, anunțuri active, mașini vândute și fotografii.

Sesiunea Supabase este reîmprospătată automat. Parola nu este salvată în localStorage. Interfața ascunsă nu reprezintă singura protecție: fiecare scriere este verificată și de politicile RLS.

## 5. Rute

- `/` — pagina principală, ultimele anunțuri și recomandări;
- `/masini` — catalog, căutare, filtre și sortare;
- `/masini/:slug` — fotografii, specificații și contact;
- `/contact` — instrucțiuni de contact;
- `/admin` — dashboard protejat, exclus din indexare.

## 6. SEO și domeniu

Fiecare rută are title, description și Open Graph proprii. `public/robots.txt` exclude dashboard-ul și trimite la `public/sitemap.xml`.

La trecerea pe domeniul final:

1. Actualizează `VITE_SITE_URL`.
2. Înlocuiește adresa de preview din `public/sitemap.xml` și `public/robots.txt` cu domeniul final.
3. Adaugă URL-rile anunțurilor nou publicate în sitemap la generarea pentru producție.

## 7. Teste

```bash
npx vitest run
```

Testele acoperă filtrele de preț/monedă, combinația an–combustibil–transmisie–kilometraj, sortarea numerică, slug-urile SEO, link-ul WhatsApp și existența rutei principale.

## Structură

```text
database/setup.sql
public/
src/
  assets/
  components/
  hooks/
  lib/
  pages/
  routes/
  test/
  types/
  styles.css
.env.example
README.md
```
