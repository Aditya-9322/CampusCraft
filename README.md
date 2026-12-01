# CampusCraft 2.0

A Firebase-backed student platform starter with:
- Email/password authentication and student profiles
- English, Marathi and Hindi UI dictionary
- Study resources and downloadable files
- Student service requests
- UPI QR/manual payment request and admin verification
- Owner/admin/staff dashboard
- Firestore and Storage security rules

## Important setup
1. Create a Firebase project and register a Web app.
2. Enable Authentication > Email/Password.
3. Create Firestore and enable Storage.
4. Copy `src/firebase-config.example.js` to `src/firebase-config.js` and fill in your Firebase web config.
5. Deploy rules: `firebase deploy --only firestore:rules,storage`.
6. Deploy Hosting: `firebase deploy --only hosting`.
7. Set up the first Owner as described below.

## First Owner bootstrap (required)
Security rules intentionally deny all admin access until an Owner is bootstrapped.
1. Register your own student account through the website.
2. In Firebase Console > Firestore, create collection `admins`.
3. Create a document whose ID is your Firebase Authentication UID.
4. Set fields:
   - `role`: `"owner"`
   - `name`: your name
   - `active`: `true`
   - `createdAt`: (timestamp)
5. Sign out and sign in again. You should see Admin Panel.
6. Owner can then add staff/admin accounts from Admin > Team. Team members must register first; enter their exact Firebase UID.

Never make `admins` publicly writable. Never use a public signup form to grant admin privileges.

## UPI configuration
In Firestore create `settings/public` with:
- `upiId`: your verified UPI ID
- `payeeName`: your business/payee name
- `qrImageUrl`: optional HTTPS URL of your UPI QR image
- `instructions`: payment instructions
- `currency`: `"INR"`

Students submit UTR/reference number and optional screenshot. Admin verifies manually. Do not treat a screenshot or client-side status as proof of payment. Confirm in your bank/UPI app before approving.

## Run locally
This is a static ES-module app. Serve the project folder using a local web server. Firebase Hosting is recommended for production.

## Notes
- Replace placeholder contact details and legal policies before launch.
- Upload only content you have rights to distribute.
- Configure Firebase Storage billing/limits and App Check before public launch.
- AI assistant is a placeholder; connect a server-side API (Cloud Functions) before enabling it. Never put an AI secret key in browser code.
- This project is a functional starter, not a guarantee of legal, tax, payment-provider or security compliance. Test with non-production accounts first.
