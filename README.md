# rrituSmm — Panel SMM në shqip

Aplikacion për shitje shërbimesh social media (ndjekës, pëlqime, shikime) me Firebase (Google Auth, Firestore), UI në shqip dhe panel admin për plotësimin e porosive.

## Nisja lokale

```bash
npm install
cp .env.example .env.local
# Plotëso .env.local (shiko më poshtë)
npm run dev
```

Hap [http://localhost:3000](http://localhost:3000).

## Çfarë duhet të konfigurosh (lista për ty)

Dërgo/më plotëso këto që aplikacioni të jetë **gati për prod**:

### 1. Projekt Firebase

1. Shko te [Firebase Console](https://console.firebase.google.com/) → **Krijo projekt**.
2. **Authentication** → Sign-in method → aktivizo **Google**.
3. **Firestore Database** → krijo databazë (mode Production).
4. **Project settings** → Your apps → shto **Web app** → kopjo konfigurimin në `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

5. Ngarko rregullat e sigurisë:
   - Në `firestore.rules`, zëvendëso `admin@example.com` me **email-in tënd të Google** (admin).
   - Firebase Console → Firestore → Rules → ngjit përmbajtjen e `firestore.rules` → Publish.
6. Krijo indeksin: Firestore do të të japë një link kur hap `/orders` — ose deploy `firestore.indexes.json` me Firebase CLI.

### 2. Email admin

Në `.env.local`:

```env
NEXT_PUBLIC_ADMIN_EMAILS=emaili.yte@gmail.com
```

Duhet të jetë **i njëjti email** me të cilin hyn me Google. Mund të vendosësh disa email, të ndara me presje.

### 3. Linku i pagesës

```env
NEXT_PUBLIC_PAYMENT_URL=https://linku-i-pageses.com/paguaj
NEXT_PUBLIC_APP_URL=https://domeni-yte.com
```

Kur klienti porosit, ridrejtohet te:

`PAYMENT_URL?order=ID&amount=12.50`

Lidhe më vonë Payop, PayPal, Stripe ose link bankar — në faqen e pagesës duhet të ridrejtojë përdoruesin pas suksesit te:

`https://domeni-yte.com/payment/success?order=ID`

Derisa të kesh webhook automatik, klienti klikon **"Kam paguar — konfirmo"** në faqen e suksesit (ose ti e shënon manualisht si "e paguar" nga admin).

### 4. Dizajni / homepage

Nuk gjeta skedar dizajni në projekt. Nëse ke screenshot nga faqja që dëshiron (kutitë, ngjyrat, fontet), **dërgo imazhin** dhe e përshtas layout-in.

`payop.com` është faqe pagesash, jo panel SMM — dizajni aktual është stil panel SMM modern me kuti me ngjyra Instagram/Facebook/etj.

### 5. Deploy (opsionale)

- [Vercel](https://vercel.com): lidh repo, vendos të njëjtat env vars.
- Shto domenin në Firebase Auth → **Authorized domains**.

### 6. Përmirësime të ardhshme (kur të jesh gati)

| Çfarë | Përshkrim |
|--------|-----------|
| Webhook pagese | Pas pagesës reale, API route që bën `status: paid` automatikisht |
| Custom Claims | Admin përmes Firebase Functions në vend të listës email |
| Çmimet në Firestore | Ndryshim çmimesh pa prekur kodin |
| Panel furnizuesi | API SMM provider për plotësim automatik |

## Struktura

| Rrugë | Përshkrim |
|-------|-----------|
| `/` | Kryefaqja — kuti platformash me logo të bardhë |
| `/platform/[id]` | Shërbimet për Instagram, Facebook, etj. |
| `/checkout?service=...` | Formular porosie → ridrejtim te pagesa |
| `/payment/success?order=...` | Konfirmim pagese |
| `/orders` | Porositë e përdoruesit |
| `/admin` | Plotësim porosish (vetëm admin) |

## Ndryshim shërbimesh / çmimeve

Edito `src/lib/services-data.ts` — shto ose ndrysho shërbimet dhe çmimet (EUR për `unitSize`, zakonisht 1000).
