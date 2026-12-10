# Lumen Foundation — Generation 7

Public website and standalone careers administration. GitHub Pages hosts the frontend; Firebase Authentication and Firestore serve recruitment and public publishing only. No connection to other organizational systems.

## Setup (before accepting any real applications)
1. In Firebase project lumen-foundation, create Firestore in production mode, enable Email/Password Authentication, and add silly-cheese.github.io under Authentication > Settings > Authorized domains.
2. Review and deploy firestore.rules using the Firebase CLI:
   firebase login
   firebase deploy --only firestore:rules --project lumen-foundation
   WARNING: this replaces the project's default Firestore rules. If this project already contains other applications or rules, merge and review instead.
3. Run scripts/bootstrap-admin.ps1 from PowerShell when ready (requires Google Cloud CLI, Node.js and authorized project access). The script prompts for email/password and grants admin authorization. Existing account passwords are preserved. Verify email on the admin page.
4. No manual UID or bootstrap secret is required.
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

## Public publishing (Generation 5)
Use communications-admin.html with the same verified authorized account. Create drafts, preview, publish, feature or archive announcements. Published documents are public immediately; do not include confidential information. Drafts and archived records are restricted by Firestore rules. Publication date is set on first publication. Homepage displays a featured or latest record, with static fallback. No publications seeded. Redeploy the combined Firestore rules before testing. Verify unauthorized access, publication and archive behavior before launch.

## Generation 6
Use admin.html as the authenticated website administration landing page. Public resource directory and FAQ are static and require no Firebase connection. The directory searches page titles and topic descriptions, not private records or live publication contents. GitHub Pages custom 404 assumes the /Lumen-Foundation/ project path; update the base if moving to a custom domain. No additional rules or bootstrap required for this generation.

## Generation 7
Shared visual refinement, responsive navigation, visible focus states, typography and spacing improvements. The small Login link in public utility navigation opens admin.html; authentication and Firestore authorization remain required. No new backend services. Browser and accessibility testing remain required before launch.

## Lumen 2.0 — Generation 1
System consistency release: readable Firebase errors, guarded form submission, account verification improvements, expired-position display, publication validation, child-page navigation and Windows CMD-compatible setup scripts. No schema or Firestore rules changes. Existing records remain compatible. Run scripts/check-site.cjs and complete live authentication and recruitment smoke tests before relying on the release.

## Lumen 2.0 — Generation 2
The administrator overview loads real position, application and publication counts on sign-in and manual refresh. Application queries run in groups of six positions, without reading private notes; incomplete application counts are shown as unavailable. Attention items include new submissions, deadlines within seven days, expired listings and draft publications. Recent activity is derived from current timestamps, not a permanent audit trail. No rules changes or migration required. Live testing remains required.

## Lumen 2.0 — Generation 3
Advanced recruitment adds stable requisition references (LUM-REQ plus the existing unique position ID), position/candidate search, status filtering, duplication as a new draft, six question types with optional/required responses, and a private five-criterion evaluation rubric. Existing newline questions and plain review notes remain readable. Versioned question and evaluation formats use existing string fields and their existing limits; no rules changes or migration. Custom question validation is client-side, not tamper-proof backend validation. No attachments or automated selection. Test new and legacy forms before accepting real applications.

## Lumen 2.0 — Generation 4
Candidate portal at candidate.html, private cloud drafts, owner-scoped application history and candidate withdrawal before final determination. Deploy updated Firestore rules before using these features. Collection-group query on applications.ownerUid may require a collection-group single-field index; follow Firebase's index error if required. Legacy records without ownerUid can be retrieved using the original position reference; no automatic backfill. No automatic email or messaging. Test two distinct candidate accounts and admin access, including draft isolation and withdrawal. Existing records remain compatible.

## Lumen 2.0 — Generation 5
Public content administration manages public document text and approved HTTPS links, homepage drafts and publishing, and scheduled homepage notices. Published notices are publicly readable immediately; date windows control display, not confidentiality. Revision labels are not immutable histories. No Storage required.

## Lumen 2.0 — Generation 6
Verified public inquiries at contact.html, administrative inbox at inquiries-admin.html, reusable recruitment correspondence templates and candidate portal inbox with read indicators. Replies are portal-only; no automatic email service, no anonymous inquiries, and no two-way candidate message thread. Inquiry responses are editable current responses, not a permanent audit trail. Deploy combined rules and indexes before live testing. No real records seeded. Review retention, access isolation and abuse prevention before opening the service publicly.
