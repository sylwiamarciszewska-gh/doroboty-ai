# Pre-exercise data instructions

Remove the educational banner from the public and workspace layouts. Put the fictional-data instructions on the persona selection screen and before the walkthrough in the participant guide.

## Acceptance criteria

- The public home and recruiter workspace open without the educational banner.
- Participants see the fictional-data instruction before choosing a persona.
- The prepared simulation label remains visible before Marek’s recommendation on the Decision tab.

## Verification

The application passed formatting, design system, lint, type, participant packet and build checks, plus 33 unit tests. On an isolated copy of the published build, 40 browser tests passed in the full run. Marek’s browser test passed on its own after reaching the time limit in the full run.

Desktop and mobile Chromium checks confirmed the three acceptance criteria. The public site served the tested build and the same journey worked without a Netlify login. [Netlify deployment](https://app.netlify.com/projects/doroboty-ai-fc5e94/deploys/6b149d4ee7beae782e2fc9de)
