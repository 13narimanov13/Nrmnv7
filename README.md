# nrmnv7 selfie consent page
Node.js 18+ required. Deploy on an HTTPS Node.js host. Install with `npm install`, start with `npm start`, and set server environment variables `BOT_TOKEN` and `CHAT_ID`. Never put the bot token in frontend code or commit it to GitHub.

The page explains before camera access that one selfie will be taken and sent to the link owner via Telegram. The visitor taps “I Agree & Continue”, then the browser's camera permission prompt appears. If granted, one selfie is sent automatically.
