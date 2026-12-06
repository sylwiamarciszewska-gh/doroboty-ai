# Embedded CV preview

The public demo opens and downloads Marek's PDF but can leave its inline viewer blank. Render each prepared, versioned CV page as a local image in the existing CV tab. Retain the original PDF actions and the saved-text fallback for custom CVs.

## Acceptance

- As Karolina, open Candidates → Marek Nowak → CV and see the readable CV page inside the tab in Chromium at desktop and mobile widths.
- Load the matching preview for both prepared CVs. Keep it confined to the CV tab and preserve each original PDF link. Show the complete saved text for custom snapshots.
- Reuse CvAttachment and RecordSheet with the C22 reading surface and C01 file actions. Verify the shared employer and candidate detail views locally.

## Local verification

- Opened Marek's CV as Karolina from the candidate list in the production build on localhost. The page image decoded and fit without horizontal scrolling at 1280, 390 and 320 px. Reviewed the desktop and mobile captures and both source page renders.
- Confirmed both PDF/PNG pairs are included together in the participant package. The PDF bytes remain unchanged.
- `./scripts/verify` passed, including 33 unit and 41 Chromium tests. Existing regressions cover preview decoding, keyboard selection, custom snapshots and serving the assets from a static subpath.
