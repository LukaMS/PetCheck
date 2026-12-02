# Changes from the low-fidelity prototype

A draft for the M4 "Summary of Changes". It is based on the two peer evaluation sessions (Ethan and Angad). Edit it to match your team's wording.

## Changes made because of the peer feedback

| Feedback | Change in the high-fidelity prototype | Why (principle) |
| --- | --- | --- |
| The "Emergency?" text and the "Get help now" link looked the same and were easy to miss (Ethan). | Emergency is now a red, filled button in the header on every screen. The home screen has a red emergency strip, and the body map screen has a red card with a filled "Get help now" button. These lead to a new Emergency screen that lists 24/7 clinics first. | Salience and visual hierarchy: the most safety-critical action stands out from everything else. Consistency: it is in the same place on every screen. |
| The first page was unclear, so it took a moment to work out how to start a check. He suggested a button that asks whether something is wrong, then a choose or add pet step (Angad). | A new Home screen asks "Is something wrong with your pet?" and has one primary button, "Start a health check". Step 1 then asks "Who are we checking on today?" and offers saved pets plus "Add a pet". A short "How it works" section explains the three steps. | Clear entry point and recognition rather than recall. This is the flow the participant suggested. |
| The step bar at the top was not clickable (Angad). | The stepper now works. Steps you have already reached are links, the current step is highlighted, and later steps are greyed out until you get there. | Visibility of system status, and user control and freedom (going back without losing answers). |

## Other changes in this iteration

- **All flows work, for three animals.** Dog, cat and corn snake each have their own illustration, body areas and questions. The lo-fi only covered Max's stomach. The corn snake supports our persona (Maya) and the exotic-pet findings from the interviews.
- **"Not sure" answer.** Interview participants often did not know which details mattered (theme T4). An uncertain answer now leads to at least "book soon" instead of forcing a guess.
- **Three result levels.** Amber ("Book a vet visit soon") now exists as a real result alongside red and green, matching the traffic light.
- **Optional details for the vet.** After a warning-sign answer, the owner can add a short detail, such as "4 times since 7 am". It appears on the vet summary. This addresses the vets' need for a quick, specific history (T3, T8).
- **Log book and timeline.** Each pet has a log book. The vet summary's timeline is built from the last 7 days of entries, which brings in the best part of our second idea (Vet-Ready Timeline).
- **Clinics that fit the animal.** For a snake, the app recommends the reptile clinic and warns that many general clinics don't treat reptiles (T6, P1's experience).
- **Body map interaction.** You can drag the model to turn it, use "Show other side", or pick from a list. This keeps the map, adds a reliable alternative, and makes it work on a phone.
- **Secondary controls work.** These include send summary to a clinic, print or save as PDF, reminders, add, edit or remove a pet, log entries, and "What's normal" information.
- **Visual design.** It has one colour system (a blue brand colour, with red, amber and green kept for urgency), one icon set (Lucide), the Inter typeface, cards with consistent spacing, and a layout that works on a laptop and a phone.

## Feedback or ideas not included, and why

- **A real 3D model.** We kept a 2D illustration that you can turn and flip. A true 3D model needs 3D assets for every animal, and it would not change what we are testing, which is whether owners can point to the problem. Both participants finished the whole task in about a minute with the 2D version.
- **Search across many species.** The lo-fi had a species search. With three supported animals, tiles are faster than searching, so search was removed. It would return if more species were added.
- **Real clinic data, maps and email.** The clinics are sample data, "Send to vet" does not send a real email, and "Directions" opens a map search. These need back-end services beyond the scope of a prototype.
- **Pacing.** Both participants said the pacing and questions were fine, so the flow stays at 4–5 questions per body area.
