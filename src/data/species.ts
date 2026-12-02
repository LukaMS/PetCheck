import type { Species, SpeciesId } from './types';

/*
 * Prototype content. The questions are written as general warning-sign
 * guidance for a design prototype. They have not been reviewed by a vet,
 * and the app always says that its result is guidance, not a diagnosis.
 */

const DOG: Species = {
  id: 'dog',
  name: 'Dog',
  plural: 'dogs',
  examples: 'Labrador, beagle, mixed breed…',
  alertQuestion: {
    id: 'alert',
    text: 'Is {name} alert and responding to you normally?',
    hint: 'For example, lifts their head, looks at you or comes when called.',
    concern: 'no',
    level: 'red',
    reason: '{name} is not alert or responding normally',
  },
  bring: ['{name}, on a leash', 'Vaccination and health records', 'A list of food, treats and medicines', 'Photos or videos of the problem'],
  watch: ['Energy and interest in walks or play', 'Eating and drinking', 'Any new or worse symptoms'],
  learn: {
    title: 'What is normal for an adult dog?',
    points: [
      'Breathing at rest is usually slow and quiet. Fast or noisy breathing while lying still is worth a call.',
      'Gums are normally pink and moist. Pale, blue or grey gums are an emergency.',
      'Most healthy dogs eat and drink every day. Missing one meal can be normal; missing several is not.',
      'One vomit with normal energy afterwards is common. Repeated vomiting, or vomiting with a swollen belly, is not.',
    ],
  },
  regions: [
    {
      id: 'head', label: 'Head & face', hotspot: { cx: 115, cy: 128, rx: 75, ry: 62 }, pin: { x: 122, y: 92 },
      questions: [
        { id: 'dog-head-breath', text: 'Is {name} having trouble breathing, or are their gums pale, blue or grey?', concern: 'yes', level: 'red', reason: 'Trouble breathing or unusual gum colour', detailPrompt: 'What do you notice?' },
        { id: 'dog-head-seizure', text: 'Has {name} had a seizure, collapsed or seemed confused today?', concern: 'yes', level: 'red', reason: 'Seizure, collapse or confusion today', detailPrompt: 'When did it happen and how long did it last?' },
        { id: 'dog-head-eye', text: 'Is an eye swollen, cloudy or held shut?', concern: 'yes', level: 'amber', reason: 'Eye is swollen, cloudy or held shut', detailPrompt: 'Which eye, and since when?' },
      ],
      watch: ['Squinting or pawing at the face', 'Changes in breathing'],
      bring: ['A photo of the eye or face'],
    },
    {
      id: 'chest', label: 'Chest & breathing', hotspot: { cx: 212, cy: 218, rx: 50, ry: 46 }, pin: { x: 212, y: 206 },
      questions: [
        { id: 'dog-chest-fast', text: 'Is {name} breathing fast or hard while resting?', hint: 'More than about 40 breaths a minute while asleep or lying still.', concern: 'yes', level: 'red', reason: 'Fast or hard breathing at rest' },
        { id: 'dog-chest-cough', text: 'Has {name} been coughing for more than a day?', concern: 'yes', level: 'amber', reason: 'Coughing for more than a day', detailPrompt: 'Dry or wet cough? Any time of day it is worse?' },
        { id: 'dog-chest-active', text: 'Is {name} still interested in walks and play?', concern: 'no', level: 'amber', reason: 'Less interested in activity than usual' },
      ],
      watch: ['Breathing rate while asleep', 'Coughing after exercise'],
      bring: ['A short video of the breathing or cough'],
    },
    {
      id: 'stomach', label: 'Stomach', hotspot: { cx: 320, cy: 238, rx: 78, ry: 26 }, pin: { x: 320, y: 238 },
      questions: [
        { id: 'dog-stom-object', text: 'Has {name} recently eaten anything unusual, like a toy, bone or unknown object?', concern: 'yes', level: 'red', reason: 'May have swallowed an object', detailPrompt: 'What was it and when?' },
        { id: 'dog-stom-vomit', text: 'Has {name} vomited more than 3 times today?', concern: 'yes', level: 'red', reason: 'Vomited more than 3 times today', detailPrompt: 'How many times, and since when?' },
        { id: 'dog-stom-bloat', text: 'Is {name}’s belly swollen or hard, or do they seem uncomfortable when you touch it?', concern: 'yes', level: 'red', reason: 'Swollen or painful belly' },
        { id: 'dog-stom-water', text: 'Is {name} drinking water and keeping it down?', concern: 'no', level: 'amber', reason: 'Not drinking or not keeping water down' },
      ],
      watch: ['Any more vomiting in the next 24 hours', 'Appetite and whether food stays down', 'Poop: diarrhea, blood or nothing at all'],
      bring: ['A photo or sample of the vomit', 'The packaging or the rest of anything they ate'],
    },
    {
      id: 'back', label: 'Back & spine', hotspot: { cx: 330, cy: 150, rx: 115, ry: 22 }, pin: { x: 330, y: 150 },
      questions: [
        { id: 'dog-back-legs', text: 'Is {name} wobbly, dragging their back legs, or unable to stand?', concern: 'yes', level: 'red', reason: 'Wobbly, dragging back legs or unable to stand' },
        { id: 'dog-back-pain', text: 'Does {name} cry out or flinch when you touch their back?', concern: 'yes', level: 'amber', reason: 'Pain when the back is touched' },
        { id: 'dog-back-stairs', text: 'Is {name} avoiding stairs or jumping that they usually do?', concern: 'yes', level: 'amber', reason: 'Avoiding stairs or jumping' },
      ],
      watch: ['Walking and getting up from lying down', 'Yelping when picked up'],
      bring: ['A video of {name} walking'],
    },
    {
      id: 'legs', label: 'Legs & paws', hotspot: { cx: 315, cy: 292, rx: 140, ry: 32 }, pin: { x: 315, y: 300 },
      questions: [
        { id: 'dog-legs-bleed', text: 'Is there bleeding that has not stopped after 5 minutes of gentle pressure?', concern: 'yes', level: 'red', reason: 'Bleeding that will not stop' },
        { id: 'dog-legs-weight', text: 'Is {name} not putting any weight on a leg?', concern: 'yes', level: 'amber', reason: 'Not putting weight on a leg', detailPrompt: 'Which leg?' },
        { id: 'dog-legs-swollen', text: 'Is a paw, leg or joint swollen or hot to the touch?', concern: 'yes', level: 'amber', reason: 'Swollen or hot paw, leg or joint' },
      ],
      watch: ['Limping after rest', 'Licking or chewing a paw'],
      bring: ['A video of {name} walking', 'A photo of the paw or leg'],
    },
    {
      id: 'tail', label: 'Tail & rear', hotspot: { cx: 500, cy: 135, rx: 34, ry: 55 }, pin: { x: 506, y: 118 },
      questions: [
        { id: 'dog-tail-strain', text: 'Is {name} straining to pee or poop with little or nothing coming out?', concern: 'yes', level: 'red', reason: 'Straining with little or nothing coming out' },
        { id: 'dog-tail-blood', text: 'Is there blood in {name}’s pee or poop?', concern: 'yes', level: 'amber', reason: 'Blood in pee or poop' },
        { id: 'dog-tail-scoot', text: 'Is {name} scooting or licking their rear a lot?', concern: 'yes', level: 'amber', reason: 'Scooting or licking the rear a lot' },
      ],
      watch: ['Pee and poop: how often, colour and amount'],
      bring: ['A photo of the poop or pee'],
    },
    {
      id: 'skin', label: 'Skin & coat',
      questions: [
        { id: 'dog-skin-swell', text: 'Is {name}’s face or body suddenly swelling, or are there raised bumps (hives)?', concern: 'yes', level: 'red', reason: 'Sudden swelling or hives' },
        { id: 'dog-skin-lump', text: 'Is there a wound, lump or hot spot that is new or getting bigger?', concern: 'yes', level: 'amber', reason: 'New or growing wound, lump or hot spot', detailPrompt: 'Where is it and how big?' },
        { id: 'dog-skin-itch', text: 'Is {name} scratching or licking so much that it keeps them awake?', concern: 'yes', level: 'amber', reason: 'Itching that keeps them awake' },
      ],
      watch: ['Size of any lump or wound (take a photo each day)', 'Scratching and licking'],
      bring: ['Photos of the skin, taken a day apart'],
    },
  ],
};

const CAT: Species = {
  id: 'cat',
  name: 'Cat',
  plural: 'cats',
  examples: 'Domestic shorthair, Siamese, Maine coon…',
  alertQuestion: {
    id: 'alert',
    text: 'Is {name} alert and responding to you normally?',
    hint: 'For example, looks at you, moves their ears or comes to you.',
    concern: 'no',
    level: 'red',
    reason: '{name} is not alert or responding normally',
  },
  bring: ['{name}, in a closed carrier', 'Vaccination and health records', 'A list of food, treats and medicines', 'Photos or videos of the problem'],
  watch: ['Eating, drinking and litter box use', 'Hiding more than usual', 'Any new or worse symptoms'],
  learn: {
    title: 'What is normal for an adult cat?',
    points: [
      'Cats hide pain well. Hiding, not grooming or sitting hunched can be the first sign something is wrong.',
      'Cats should not breathe with their mouth open. Open-mouth breathing is an emergency.',
      'A cat that has not eaten for more than a day should see a vet, even if they seem fine otherwise.',
      'Straining in the litter box with little or no pee can be life-threatening, especially in male cats.',
    ],
  },
  regions: [
    {
      id: 'head', label: 'Head & face', hotspot: { cx: 160, cy: 135, rx: 62, ry: 62 }, pin: { x: 160, y: 104 },
      questions: [
        { id: 'cat-head-mouth', text: 'Is {name} breathing with their mouth open, or are their gums pale, blue or grey?', concern: 'yes', level: 'red', reason: 'Open-mouth breathing or unusual gum colour' },
        { id: 'cat-head-seizure', text: 'Has {name} had a seizure, collapsed or seemed confused today?', concern: 'yes', level: 'red', reason: 'Seizure, collapse or confusion today', detailPrompt: 'When did it happen and how long did it last?' },
        { id: 'cat-head-eye', text: 'Is an eye swollen, cloudy, runny or held shut?', concern: 'yes', level: 'amber', reason: 'Eye is swollen, cloudy, runny or held shut', detailPrompt: 'Which eye, and since when?' },
      ],
      watch: ['Squinting or pawing at the face', 'Sneezing or a runny nose'],
      bring: ['A photo of the eye or face'],
    },
    {
      id: 'chest', label: 'Chest & breathing', hotspot: { cx: 215, cy: 225, rx: 45, ry: 42 }, pin: { x: 215, y: 222 },
      questions: [
        { id: 'cat-chest-fast', text: 'Is {name} breathing fast or hard while resting?', hint: 'More than about 40 breaths a minute while asleep.', concern: 'yes', level: 'red', reason: 'Fast or hard breathing at rest' },
        { id: 'cat-chest-cough', text: 'Has {name} been coughing or wheezing?', hint: 'It can look like trying to cough up a hairball with nothing coming out.', concern: 'yes', level: 'amber', reason: 'Coughing or wheezing' },
        { id: 'cat-chest-hide', text: 'Is {name} hiding much more than usual?', concern: 'yes', level: 'amber', reason: 'Hiding more than usual' },
      ],
      watch: ['Breathing rate while asleep', 'Hiding or not wanting to be touched'],
      bring: ['A short video of the breathing or cough'],
    },
    {
      id: 'stomach', label: 'Stomach', hotspot: { cx: 325, cy: 245, rx: 75, ry: 22 }, pin: { x: 325, y: 244 },
      questions: [
        { id: 'cat-stom-string', text: 'Has {name} swallowed string, thread, ribbon, a hair tie or another object?', concern: 'yes', level: 'red', reason: 'May have swallowed string or an object', detailPrompt: 'What was it and when?' },
        { id: 'cat-stom-vomit', text: 'Has {name} vomited more than 3 times today?', concern: 'yes', level: 'red', reason: 'Vomited more than 3 times today', detailPrompt: 'How many times, and since when?' },
        { id: 'cat-stom-food', text: 'Has {name} not eaten for more than 24 hours?', concern: 'yes', level: 'amber', reason: 'Has not eaten for more than 24 hours' },
        { id: 'cat-stom-water', text: 'Is {name} drinking and keeping water down?', concern: 'no', level: 'amber', reason: 'Not drinking or not keeping water down' },
      ],
      watch: ['Any more vomiting in the next 24 hours', 'Whether {name} eats their next meal', 'Litter box: diarrhea or no poop'],
      bring: ['A photo of the vomit', 'The rest of anything they swallowed, if you have it'],
    },
    {
      id: 'back', label: 'Back & spine', hotspot: { cx: 330, cy: 168, rx: 110, ry: 20 }, pin: { x: 330, y: 166 },
      questions: [
        { id: 'cat-back-legs', text: 'Did {name} suddenly lose the use of their back legs, or are the back legs cold?', concern: 'yes', level: 'red', reason: 'Sudden back-leg weakness or cold back legs' },
        { id: 'cat-back-pain', text: 'Does {name} hiss, cry or flinch when you touch their back?', concern: 'yes', level: 'amber', reason: 'Pain when the back is touched' },
        { id: 'cat-back-jump', text: 'Has {name} stopped jumping onto furniture they usually use?', concern: 'yes', level: 'amber', reason: 'Stopped jumping up' },
      ],
      watch: ['Jumping and climbing', 'Walking and posture'],
      bring: ['A video of {name} walking'],
    },
    {
      id: 'legs', label: 'Legs & paws', hotspot: { cx: 312, cy: 295, rx: 135, ry: 30 }, pin: { x: 312, y: 302 },
      questions: [
        { id: 'cat-legs-bleed', text: 'Is there bleeding that has not stopped after 5 minutes of gentle pressure?', concern: 'yes', level: 'red', reason: 'Bleeding that will not stop' },
        { id: 'cat-legs-weight', text: 'Is {name} not putting any weight on a leg?', concern: 'yes', level: 'amber', reason: 'Not putting weight on a leg', detailPrompt: 'Which leg?' },
        { id: 'cat-legs-swollen', text: 'Is a paw or leg swollen, or is there a lump that feels warm?', hint: 'Cats often get abscesses from bites or scratches.', concern: 'yes', level: 'amber', reason: 'Swollen paw or leg, or a warm lump' },
      ],
      watch: ['Limping after rest', 'Licking a paw'],
      bring: ['A photo of the paw or leg'],
    },
    {
      id: 'tail', label: 'Tail, bladder & rear', hotspot: { cx: 520, cy: 150, rx: 45, ry: 75 }, pin: { x: 528, y: 128 },
      questions: [
        { id: 'cat-tail-pee', text: 'Is {name} going to the litter box often, but little or no pee comes out?', concern: 'yes', level: 'red', reason: 'Straining to pee with little or nothing coming out' },
        { id: 'cat-tail-blood', text: 'Is there blood in {name}’s pee or poop?', concern: 'yes', level: 'amber', reason: 'Blood in pee or poop' },
        { id: 'cat-tail-outside', text: 'Is {name} peeing outside the litter box?', concern: 'yes', level: 'amber', reason: 'Peeing outside the litter box' },
      ],
      watch: ['Litter box: how often and how much', 'Crying while peeing'],
      bring: ['A photo of the litter box clumps'],
    },
    {
      id: 'skin', label: 'Skin & coat',
      questions: [
        { id: 'cat-skin-swell', text: 'Is {name}’s face or body suddenly swelling, or are there raised bumps?', concern: 'yes', level: 'red', reason: 'Sudden swelling or raised bumps' },
        { id: 'cat-skin-lump', text: 'Is there a wound, lump or swelling that is new or getting bigger?', concern: 'yes', level: 'amber', reason: 'New or growing wound, lump or swelling', detailPrompt: 'Where is it and how big?' },
        { id: 'cat-skin-bald', text: 'Is {name} over-grooming so much that there are bald patches?', concern: 'yes', level: 'amber', reason: 'Over-grooming with bald patches' },
      ],
      watch: ['Size of any lump (take a photo each day)', 'Grooming and scratching'],
      bring: ['Photos of the skin, taken a day apart'],
    },
  ],
};

const SNAKE: Species = {
  id: 'snake',
  name: 'Corn snake',
  plural: 'corn snakes',
  examples: 'Corn snake, any colour morph',
  vetNote: 'Many general clinics do not treat reptiles. Call ahead, or go to an exotic or reptile vet.',
  alertQuestion: {
    id: 'alert',
    text: 'Is {name} alert, flicking their tongue and reacting when you come near?',
    concern: 'no',
    level: 'red',
    reason: '{name} is not alert or reacting normally',
  },
  bring: ['{name}, in a secure, warm container', 'Enclosure temperature and humidity readings', 'Feeding and shedding dates', 'Photos of {name} and the enclosure', 'The last shed skin, if you kept it'],
  watch: ['Breathing and mouth', 'Interest in food at the next feeding', 'The next shed: does it come off in one piece?'],
  learn: {
    title: 'What is normal for a corn snake?',
    points: [
      'Hiding and staying still for long periods is normal behaviour, so changes can be easy to miss.',
      'Before a shed, the eyes turn cloudy blue-grey for a few days. This is normal.',
      'Many snakes refuse food while shedding. Skipping one or two meals at that time is usually fine.',
      'Health depends on the enclosure: a warm side around 29–31 °C and humidity around 40–60% help shedding.',
    ],
  },
  regions: [
    {
      id: 'head', label: 'Head & mouth', hotspot: { cx: 72, cy: 207, rx: 52, ry: 36 }, pin: { x: 92, y: 248 },
      questions: [
        { id: 'snk-head-breath', text: 'Is {name} breathing with their mouth open, or can you hear wheezing or clicking?', concern: 'yes', level: 'red', reason: 'Open-mouth breathing, wheezing or clicking' },
        { id: 'snk-head-mucus', text: 'Is there bubbly mucus around the nose or mouth?', concern: 'yes', level: 'amber', reason: 'Bubbly mucus around the nose or mouth' },
        { id: 'snk-head-rot', text: 'Is the mouth red or swollen, or are there cheesy yellow patches inside?', concern: 'yes', level: 'amber', reason: 'Red, swollen mouth or yellow patches' },
      ],
      watch: ['Mouth and nose for mucus', 'Breathing sounds'],
      bring: ['A close-up photo of the mouth'],
    },
    {
      id: 'eyes', label: 'Eyes', hotspot: { cx: 70, cy: 198, rx: 14, ry: 12 }, pin: { x: 64, y: 160 },
      questions: [
        { id: 'snk-eye-blue', text: 'Are {name}’s eyes cloudy or blue-grey?', concern: 'yes', level: 'info', reason: 'Cloudy blue-grey eyes usually mean a shed is coming in the next few days' },
        { id: 'snk-eye-cap', text: 'Is an eye cap (the clear scale over the eye) still stuck after the rest of the shed came off?', concern: 'yes', level: 'amber', reason: 'Eye cap stuck after shedding' },
        { id: 'snk-eye-swell', text: 'Is an eye swollen or bulging?', concern: 'yes', level: 'amber', reason: 'Swollen or bulging eye' },
      ],
      watch: ['Eye caps after the next shed'],
      bring: ['A close-up photo of the eye', 'The shed skin, to check whether the eye caps came off'],
    },
    {
      id: 'body', label: 'Body', hotspot: { cx: 220, cy: 160, rx: 90, ry: 40 }, pin: { x: 220, y: 150 },
      questions: [
        { id: 'snk-body-limp', text: 'Is {name} limp, or unable to turn the right way up when gently turned over?', concern: 'yes', level: 'red', reason: 'Limp or cannot turn the right way up' },
        { id: 'snk-body-lump', text: 'Is there a lump or swelling along the body?', concern: 'yes', level: 'amber', reason: 'Lump or swelling along the body', detailPrompt: 'Where is it, and how big?' },
        { id: 'snk-body-food', text: 'Has {name} refused food for more than 4 weeks, outside of a shed?', concern: 'yes', level: 'amber', reason: 'Refused food for more than 4 weeks', detailPrompt: 'When did {name} last eat?' },
      ],
      watch: ['Interest in food at the next feeding', 'Weight (weigh every 2 weeks)'],
      bring: ['Weight records, if you have them'],
    },
    {
      id: 'belly', label: 'Belly & scales', hotspot: { cx: 380, cy: 255, rx: 80, ry: 30 }, pin: { x: 380, y: 266 },
      questions: [
        { id: 'snk-belly-rot', text: 'Are there red, brown or raised patches on the belly scales?', concern: 'yes', level: 'amber', reason: 'Red, brown or raised belly scales' },
        { id: 'snk-belly-thin', text: 'Does {name} look thinner than usual, with a sunken belly or visible spine?', concern: 'yes', level: 'amber', reason: 'Looks thinner than usual' },
        { id: 'snk-belly-wet', text: 'Has the substrate (bedding) been staying wet or dirty?', concern: 'yes', level: 'info', reason: 'Wet or dirty bedding can irritate belly scales. Keep it dry and clean.' },
      ],
      watch: ['Belly scales after cleaning the enclosure'],
      bring: ['A photo of the belly scales'],
    },
    {
      id: 'tail', label: 'Tail & vent', hotspot: { cx: 572, cy: 212, rx: 30, ry: 52 }, pin: { x: 566, y: 262 },
      questions: [
        { id: 'snk-tail-prolapse', text: 'Is there pink or red tissue sticking out of the vent (the opening under the tail)?', concern: 'yes', level: 'red', reason: 'Tissue sticking out of the vent' },
        { id: 'snk-tail-shed', text: 'Is there a ring of old skin stuck around the tail tip?', concern: 'yes', level: 'amber', reason: 'Old skin stuck around the tail tip', detailPrompt: 'How long has it been stuck?' },
        { id: 'snk-tail-dark', text: 'Is the tail tip dark, shrivelled or swollen?', concern: 'yes', level: 'amber', reason: 'Tail tip is dark, shrivelled or swollen' },
      ],
      watch: ['Tail tip after the next shed', 'Poop: regular, normal colour'],
      bring: ['A photo of the tail tip'],
    },
    {
      id: 'skin', label: 'Skin & shedding',
      questions: [
        { id: 'snk-skin-mites', text: 'Do you see tiny moving black or red dots on {name} or in the water bowl?', concern: 'yes', level: 'amber', reason: 'Possible mites (tiny moving dots)' },
        { id: 'snk-skin-pieces', text: 'Did {name} shed in pieces instead of one full piece?', concern: 'yes', level: 'amber', reason: 'Shed came off in pieces' },
        { id: 'snk-skin-humid', text: 'Is the enclosure humidity lower than usual (below about 40%)?', concern: 'yes', level: 'info', reason: 'Low humidity often causes stuck shed. Raise it and add a humid hide.' },
      ],
      watch: ['Humidity and temperature each day', 'The next shed: does it come off in one piece?'],
      bring: ['The shed skin'],
    },
  ],
};

export const SPECIES: Record<SpeciesId, Species> = { dog: DOG, cat: CAT, snake: SNAKE };
export const SPECIES_LIST: Species[] = [DOG, CAT, SNAKE];

export const fill = (text: string, name: string) => text.replace(/\{name\}/g, name);
