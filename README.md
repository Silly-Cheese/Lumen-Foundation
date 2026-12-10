# Lumen Foundation — Generation 4

Public website and standalone careers administration. GitHub Pages hosts the frontend; Firebase Authentication and Firestore serve recruitment only. No connection to other organizational systems.

## Setup (before accepting any real applications)
1. In Firebase project lumen-foundation, create Firestore in production mode, enable Email/Password Authentication, and add silly-cheese.github.io under Authentication > Settings > Authorized domains.
2. Review and deploy firestore.rules using the Firebase CLI:
   firebase login
   firebase deploy --only firestore:rules --project lumen-foundation
   WARNING: this replaces the project's default Firestore rules. If this project already contains other applications or rules, merge and review instead.
3. Create your own email/password account in Authentication > Users. Verify your email using recruitment-admin.html (sign in, resend verification, follow link, refresh).
4. Copy the exact Authentication UID. In Firestore console create collection careersAdmins, document ID equal to that UID, and boolean field enabled=true (document existence grants admin access; delete the document to revoke). No website user can create an admin.
5. Open recruitment-admin.html and sign in. Create a draft, then publish a position with a future deadline. Test with a separate verified candidate account. Verify that unapproved users cannot list applications, access private notes, or edit roles. Confirm expiry, closure and duplicate submissions. Review privacy contact and retention arrangements before launch.

All roles are unpaid volunteer service. No public admin registration, no personal photography, no storage uploads, no candidate data in GitHub. Applicants create verified email accounts, submit once per position, and receive a reference. Administrators manage listings and application status and private notes. Selection is not a formal appointment. No automated email notices besides Firebase authentication messages. Additional questions are free-text; review responses manually. Date/time uses administrator's local time and is stored as a timestamp.

## Roadmap
1. Public website and identity
2. Governance and transparency
3. Careers and volunteer opportunities
4. Standalone recruitment management
5. Public communications
6. Website experience
7. Mobile, accessibility and editorial review
8. Performance, security and launch review

Deployment and browser/emulator tests are required before real use.
