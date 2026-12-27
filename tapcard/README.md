# TapCard

New single-stack TapCard app for Laurent Laboise. Marketing, public QR cards, customer dashboard, and API live in this Next.js project.

The older NestJS API and `digital-card-platform` folders in this repository are a feature checklist only. They are not this product.

## Local run

```bash
cd tapcard
cp .env.example .env
# set DATABASE_URL and local seed passwords
npm install
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Open `http://localhost:3000`. Sample card: `/card/somphone`.

## Prices

- Yearly membership: **$58.20** paid at once ($4.85 a month), renews yearly
- Try month: **$9.85**
- Checkout stays off until a billing rail is configured
- Do not create live Stripe products from this app

## Brand

Scheme A Market Orange: `#FF5722`, charcoal `#303942`, paper `#F7F4EF`. Headings use Phetsarath Bold. Body uses Noto Sans Lao.
