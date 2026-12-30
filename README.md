# A New Year Surprise

A personalized, responsive New Year greeting built with React, Vite, Tailwind CSS, Framer Motion, Lucide, and Canvas Confetti.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, or check code style with `npm run lint`.

## Configure Telegram delivery

Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in the deployment environment. In Vercel, add both under **Project Settings → Environment Variables**, then redeploy. For local development, add them to `.env` (do not commit that file). The bot must be able to send messages to the configured chat.

## Customize the gift

Edit `src/data/data.js` for names, greetings, section copy, settings, and wish cards. Components read their content from this object so personal details do not need to be changed in the UI code.

- Change `recipient.name`, `recipient.nickname`, and `recipient.greeting` to personalize the welcome and page. Use `{name}` in the greeting to insert the configured name.
- Update the messages in `appreciation.messages` and `letter.paragraphs` to change the reminders and note.
- Change `settings.year` to update the countdown and displayed year.
- Add, edit, or remove entries in `wishes` to change the wish cards. Supported icon names are mapped in `src/components/WishesSection.jsx`; unknown names use a sparkle icon.
- Set `settings.showWelcomePopup`, `enableMusic`, `enableFireworks`, `enableParticles`, or `enableCountdown` to control optional features.

## Replace photos

Put `profile.jpg`, `memory1.jpg`, and `memory2.jpg` in `public/images/memories/`, then update `recipient.profileImage` or the matching `memories[].image` path in `src/data/data.js`. Missing memory photos fall back to the decorative frame.

## Add background music

Add an MP3 file at `public/audio/background-music.mp3`. The floating player waits for a user click before playback, as required by browser autoplay rules. Music is optional and can be disabled with `settings.enableMusic`.
