# PetCheck – high-fidelity prototype

SFWRENG 4HC3 · Design Project M4. PetCheck helps a pet owner decide how urgent a health problem is. The owner taps the problem area on a body map of their pet, answers a few yes / no / not sure questions, and gets one next step: **go to a vet now**, **book a visit soon**, or **keep watching at home**. They also get a one-page summary for the vet.

It supports **dogs, cats and corn snakes**. Each animal has its own body map, body areas and questions.

> Prototype only. The questions are general warning signs written for a design project and have not been reviewed by a vet. The clinics, phone numbers and emails are made up.

## Run it locally (about 1 minute)

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173).

To build the static site: `npm run build`. The output is in `dist/`. Because the app uses relative paths and hash URLs (`#/check/pet`), the `dist` folder works from any web host or sub-folder.

## Put it online with GitHub Pages

1. Create a GitHub repository and push this folder to the `main` branch.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes the site on every push to `main`.
4. The link appears in **Settings → Pages** after the first run (for example `https://your-name.github.io/petcheck/`).

## Demo data

The app starts with three sample pets: **Max** (dog), **Luna** (cat) and **Bobby** (corn snake). Max and Bobby already have log book entries, so the vet summary has a timeline. Everything you add is saved in the browser (localStorage). **Reset demo data**, in the footer, brings back the starting state.

## Screens and what they do

| Screen | Route | Key functions |
| --- | --- | --- |
| Home | `#/` | Start a health check · Emergency shortcut · your pets (check a pet directly) · reminders · recent checks · how it works |
| 1. Choose pet | `#/check/pet` | Pick a saved pet · add a new pet (dog, cat or corn snake) |
| 2. Body map | `#/check/area` | Tap an area on the body map · drag to turn the model · "Show other side" · pick from a list instead · emergency card |
| 3. Questions | `#/check/questions` | One question at a time · Yes / No / Not sure · optional details for the vet · previous question · progress bar |
| 4. Result | `#/check/result/:id` | Red, amber or green result with reasons · what to bring or what to watch for · nearest suitable clinics (call, directions) · send summary · reminder · log book note · "what's normal" info |
| 5. Vet summary | `#/check/prep/:id` | Pet and owner details · urgency strip · answers with editable details · timeline from the log book · add an event · bring-with-you checklist · notes · print / save as PDF · send to vet |
| Emergency | `#/emergency` | 24/7 clinics first · filter by animal · what to do while you travel |
| My pets | `#/pets` | All pets · start a check · open a profile |
| Pet profile | `#/pets/:id` | Edit or remove the pet · log book (add and delete entries) · past checks · reminders |

The progress bar at the top of the check is clickable for any step you have already reached.

## How the result is decided (`src/lib/triage.ts`)

Each question has a warning-sign answer and a level:

- Any **red** warning sign → **Go to a vet now**
- "Not sure" on a red-level question, any **amber** warning sign, or 2+ "Not sure" answers → **Book a vet visit soon**
- Otherwise → **Keep watching at home**

Some snake questions are **info** only (for example, cloudy eyes before a shed). They show under "Good to know" and don't change the result.

## Project structure

```
src/
  data/       species.ts (body areas + questions), clinics.ts, types.ts
  lib/        triage.ts (result logic), format.ts (dates, ids)
  state/      store.tsx (app state, saved to localStorage)
  components/ Layout, Stepper, BodyMap, AnimalArt (illustrations), dialogs, ui
  pages/      Home, ChoosePet, BodyArea, Questions, Result, PrepSheet, Emergency, Pets
```

To change or add questions, edit `src/data/species.ts`. Use `{name}` where the pet's name should appear.
