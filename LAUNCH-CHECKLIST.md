# Lumen Foundation — launch checklist

## Before deployment
- Confirm public mission, program relationships, governance language and authorized documents.
- Establish privacy contact, retention/deletion policy and applicant eligibility/age requirements; review appropriate safeguards for minors.
- Enable Email/Password Auth; create Firestore in production mode; authorize silly-cheese.github.io in Auth.
- Review rules against any existing Firebase services. Deploy combined rules only after review.
- Bootstrap the administrator using the local script and verify the account email.
- Enable GitHub Pages from main / root.

## Test with separate accounts (no real applicant information)
- Anonymous: read published roles and publications; cannot read drafts, applicant records, private notes or write anything.
- Unverified account: cannot submit or administer.
- Verified candidate: submit once to a published role before its deadline; read only own application; cannot read notes, alter status, list applicants or grant admin.
- Administrator: create draft, publish, edit, close, archive; review and delete test application; publish and archive test announcement.
- Disable admin by setting enabled=false; confirm privileged operations fail. Restore from console.
- Test closing date enforcement using an expired listing; confirm no submissions.
- Check login, reset and verification email delivery; test sign-out and shared device behavior.
- Test mobile navigation, keyboard focus, screen-reader headings, contrast, form validation and links in actual browsers.
- Review Firebase quotas and abuse protection before public recruitment. Email verification limits casual abuse but is not comprehensive anti-spam.
- Remove test content and confirm actual public information is approved.

No production readiness certification is implied by source checks. No Functions, Storage or Firebase Hosting required.
