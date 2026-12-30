# Skin Steps

A skincare routine app for iPhone, Android and the web, built with Expo and React Native.

You answer a few questions, or describe your skin in your own words, and the app builds a morning and night routine with the reason for each step.

> **Prototype.** It is not deployed or in any app store. The rules and wording have not been reviewed by a dermatologist or pharmacist. It gives general information, cannot diagnose anything, and does not replace a doctor.

## Features

- **Routine:** ordered morning and night steps, a week-by-week plan for adding products, and daily check-offs
- **Products by country:** suggestions for Canada, the US, the UK and Australia, plus what to look for on the label anywhere else
- **Safety rules:** answers about pregnancy, allergies, prescriptions and age change what is suggested, and urgent symptoms show "see a doctor" instead of a routine
- **What may be making it worse:** ingredients, products and habits to avoid for your skin
- **Ingredient checker:** paste a product's ingredient list to see what may not suit you
- **Photo check (optional, adults only):** asks Claude to look for visible signs, and only sends the photo after you agree

Answers are saved on the device. There are no accounts.

## Run it

You need [Node.js](https://nodejs.org).

```bash
git clone https://github.com/palbhatia/skincare-app.git
cd skincare-app
npm install
npx expo start --web
```

For the iPhone Simulator (needs a Mac with Xcode), use `npx expo run:ios`.

The photo check needs an Anthropic API key, which is billed per use. Copy `.env.example` to `.env`, add the key, and restart the app. Everything else works without it. Never commit `.env`.

There is a longer [step-by-step Mac guide](docs/SETUP-MAC.md).

## Tests

```bash
npm test
```

This checks the safety rules against about 200,000 combinations of answers. It covers the routine logic, not the screens or the photo check.

## Where things are

| Path | What it holds |
|---|---|
| `src/app` | Screens, and the photo check's server route |
| `src/engine` | Routine rules, text parsing and the ingredient checker |
| `src/data` | Questions, products, ingredients and sources |
| `test` | Tests for the engine |
