# Skin Steps: set it up on your Mac

This is a separate app from your spending tracker. It has its own folder, and there is **no second backend window** to run.

## 1. Get the folder

In Terminal:

```bash
cd ~/Documents/projects
gh repo clone palbhatia/skincare-app
```

## 2. Install it (once)

Open **Terminal**, paste this, and press Enter:

```bash
cd ~/Documents/projects/skincare-app
npm install
```

It takes a minute or two. Yellow "warn" lines are fine.

## 3. Open it

**Quickest look, in your browser:**

```bash
cd ~/Documents/projects/skincare-app
npx expo start --web
```

**In the iPhone Simulator, like your spending app:**

```bash
cd ~/Documents/projects/skincare-app
npx expo run:ios
```

The first build takes 5 to 20 minutes. If it says port 8081 is already in use, your spending app is still running. Type `y` to use another port.

Press **Ctrl + C** in Terminal to stop the app.

## 4. Turn on the photo check (optional)

Everything else works without this. The photo check asks Claude to look at the picture, which needs a key and costs a few cents a photo.

1. Go to https://platform.claude.com/keys/api-keys, sign in, and create a key. You need to add some credit under Billing. This is separate from a Claude subscription.
2. In Terminal:

   ```bash
   cd ~/Documents/projects/skincare-app
   cp .env.example .env
   open -e .env
   ```

3. Paste the key right after `ANTHROPIC_API_KEY=`, save, and close.
4. Stop the app with Ctrl + C and start it again.

Never share the `.env` file or paste the key into a chat.

The Simulator has no camera, so use **Choose** there. **Take photo** needs a real iPhone.

## If something goes wrong

- **"command not found: npm"**: close Terminal, open it again, and retry.
- **"no such file or directory"**: the folder is not in Documents/projects. Check step 1.
- Anything else: copy the last 20 lines from Terminal and send them to Claude.

## Where things are

| You want to change | File |
|---|---|
| Products, countries, shop links | `src/data/products.js` |
| The science text and which ingredients get along | `src/data/science.js` |
| The "may make it worse" lists | `src/data/culprits.js` |
| The questions | `src/data/questions.js` |
| The rules that build a routine | `src/engine/routine.js` |
| Colours and fonts | `src/lib/theme.js` |
| What the photo check looks for | `src/app/api/analyze+api.js` |

After changing anything, run `npm test`. It checks the safety rules (for example, no retinoids in pregnancy) against about 200,000 mixes of answers.

## Before other people use it

- Have a dermatologist or pharmacist review the rules and wording.
- The photo check runs on your Mac for now. It needs to go online, with limits on use, before it works away from home.
- App stores look closely at health apps. This one already avoids diagnosing, says to see a doctor, and asks before sending a photo, which Apple's rules require. You will also need a privacy policy.
- Recheck the shop links every few months.
