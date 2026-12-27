# KELME საქართველო — ონლაინ მაღაზია

Next.js 16 · React 19 · TypeScript · Tailwind 4 · Firebase (Firestore + Auth)

```bash
npm install
npm run dev      # http://localhost:3001
```

Firebase-ის გარეშეც იხსნება: კატალოგი ჩანს `src/data/products.json`-იდან, მაგრამ შეკვეთა, ანგარიშები და ადმინ პანელი გამორთულია.

## Firebase-ის ჩართვა (ერთხელ)

1. [console.firebase.google.com](https://console.firebase.google.com) → **Create a project**. გააკეთე ცალკე პროექტი მაღაზიისთვის: აკადემიის პროექტში ეს წესები აკადემიის საიტს გააჩერებს.
2. **Firestore Database → Create database** → *production mode*, რეგიონი `europe-west3`.
3. **Firestore → Rules** → ჩასვი `firestore.rules`-ის ტექსტი → **Publish**.
4. **Authentication → Get started → Email/Password → Enable**.
5. **Project settings → General → Your apps → Web (`</>`)** → მნიშვნელობები ჩაწერე `.env.local`-ში (სია: `.env.example`).
6. **Project settings → Service accounts → Generate new private key** → JSON ფაილიდან `client_email` და `private_key` ჩაწერე `.env.local`-ში. ეს გასაღები საიდუმლოა: არ ატვირთო GitHub-ზე და არავის გაუგზავნო.
7. კატალოგის ატვირთვა: `npm run seed`
8. დარეგისტრირდი საიტზე (`/account/register`), შემდეგ: `npm run make-admin -- შენი@ელფოსტა`. გამოდი და თავიდან შედი → `/admin`.

ჰოსტინგზე (მაგ. Vercel) იგივე ცვლადები დაამატე *Environment Variables*-ში, `SITE_URL`-თან ერთად. Firebase-ში **Authentication → Settings → Authorized domains**-ს დაუმატე საიტის დომენი.

## როგორ მუშაობს

- ბრაუზერი ბაზას პირდაპირ ვერ ეხება. ყველაფერი გადის `/api`-ზე, ბაზაში წერს მხოლოდ სერვერი (`src/lib/server`).
- ფასს და მარაგს ყოველთვის სერვერი ითვლის. ბოლო წყვილს ორი ადამიანი ვერ იყიდის.
- შეკვეთის გაუქმება ადმინ პანელში წყვილს მარაგში აბრუნებს.
- ადმინი არის მომხმარებელი, რომელსაც აქვს `kelmeAdmin` (`npm run make-admin`).

| კოლექცია | რა ინახება |
| --- | --- |
| `kelme_products` | კატალოგი, ფასები, მარაგი |
| `kelme_orders` | შეკვეთები |
| `kelme_users` | პროფილები |
| `kelme_team_leads` | გუნდური მოთხოვნები |
| `kelme_subscribers` | სიახლეების გამომწერები |
| `kelme_limits` | სპამისგან დაცვა. ძველები რომ თავისით წაიშალოს: Firestore → TTL → ველი `expireAt` |

## სად რა იცვლება

- მისამართი, ტელეფონი, მიწოდების ფასი, აქციის თარიღები და კოდები: `src/data/storeConfig.ts`
- ტექსტები (ქართული/ინგლისური): `src/data/strings.ts`, `src/data/infoPages.ts`
- მთავარი გვერდის ბანერები და სიახლეები: `src/data/content.ts`
- მარაგი და ფასები: `/admin`, ან Excel-იდან `python tools/update_stock.py` და შემდეგ `npm run seed -- --update` (Excel-ის მარაგი ბაზისას გადაეწერება)

## შემოწმება

```bash
npm run lint
npm run typecheck
npm test
npm run test:db   # API ნამდვილ ბაზასთან, Firebase ემულატორში. სჭირდება Java 21+
```
