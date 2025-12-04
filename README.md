<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1qeaxsqbuQuAh6-t6ome2OPBF3tMVNCRt

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Accessibility regression checks

Run these quick manual checks before releasing changes:

- Navigate the landing page and results dashboard using only the keyboard. Confirm the skip link, accessibility mode menu, input toggle buttons, analysis CTA, and "Analizar otro reporte" button are reachable and visibly focused.
- With a screen reader enabled, verify announcements for the accessibility mode switcher, loading state, and the first heading in the results region after an analysis completes.
- Switch between the accessibility modes (incluyendo Modo Oscuro y los perfiles para daltonismo) and confirm contrast remains readable and focus outlines stay visible.
