# AI usage and authorship

**Created by Karl-Anthony Garozzo and Gwendal Lavolée.**

## Original project

The following declaration records the authors' account of how they used AI:

| Area                                   | Contribution                                                                          |
| -------------------------------------- | ------------------------------------------------------------------------------------- |
| Perfume records and fragrance datasets | AI assisted with populating and expanding all perfume records and fragrance datasets. |
| Architecture                           | AI assisted with the initial architecture design and project organization.            |
| Specific development blockers          | AI provided occasional help when the authors were stuck.                              |
| Remaining original implementation      | Developed by Karl-Anthony Garozzo and Gwendal Lavolée.                                |

This is an authorship declaration, not a line-by-line audit of the project's history. Source links and research limitations remain documented separately; AI assistance is not a source of factual authority for fragrance data.

## Later maintenance

The English translation, documentation updates, credits and code cleanup in this maintenance pass were also AI-assisted. This work includes replacing the bilingual interface with English text, removing language-switching code, and checking that catalogue matching and saved collections keep working.

## Application behavior

The running application does not call an AI model. Filtering, quiz suggestions and similar-perfume recommendations use local JSON records and readable JavaScript rules in `src/utils/catalogue.js`, `src/utils/recommendations.js` and `src/utils/discovery.js`.

The project keeps Vue's Options API and the professor's existing references. The README maps course concepts to their implementation files.
