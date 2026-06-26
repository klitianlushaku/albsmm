# Firebase — hapat që mungojnë (projekti: rriituSMM-47ad0)

Konfigurimi nga Console është kopjuar në `.env.local`. Duhet të aktivizosh edhe këto në [Firebase Console](https://console.firebase.google.com/project/rriituSMM-47ad0):

## 1. Google Sign-In (e detyrueshme)

1. **Build** → **Authentication** → **Get started**
2. **Sign-in method** → **Google** → **Enable** → Save
3. Shto **Authorized domains**: `localhost` (dev) + domeni yt (prod)

## 2. Firestore (e detyrueshme për porosi)

1. **Build** → **Firestore Database** → **Create database**
2. Zgjidh **Production** (ose test mode për provë, pastaj rregullat)
3. Zgjidh rajonin (p.sh. `europe-west1`)
4. **Rules** → kopjo përmbajtjen nga `firestore.rules` në projekt
5. Zëvendëso `admin@example.com` me **email-in tënd Google**
6. Kliko **Publish**

## 3. Indeks Firestore

Herën e parë që hap `/orders`, Firebase mund të kërkojë indeks. Kliko linkun në error ose krijo:

- Collection: `orders`
- Fields: `userId` Asc, `createdAt` Desc

## 4. Admin në app

Në `.env.local`:

```env
NEXT_PUBLIC_ADMIN_EMAILS=emaili.yte@gmail.com
```

Rinis serverin: `npm run dev`

## 5. (Opsionale) Analytics

`measurementId` është në `.env.local` — aktivizohet automatikisht në browser.

---

## Test i shpejtë

1. `npm run dev`
2. Kliko **Hyr me Google** — duhet të hapet popup Google
3. Bëj një porosi test → shiko te **Firestore** → `orders`

Nëse Google login dështon: kontrollo që Authentication është aktiv dhe domain `localhost` është i autorizuar.
