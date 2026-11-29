# Account Security

Rizzzler supports email/password accounts and optional Google or GitHub sign-in. These sign-in providers are separate from the removed first-party OAuth application platform.

## Account protections

- Passwords are hashed with bcryptjs.
- Email verification is required for password-based registration.
- Password reset uses time-limited verification codes.
- User sessions are stored in MongoDB and use HTTP-only cookies.
- Login and registration activity can generate security email notifications.
- Account owners can change their password from `/dashboard/security`.
- Users can pause their public profile or delete their account from Customize.

## Customization data

Profile details, theme selection, visual effects, social links, audio options, and email preferences are submitted together from the Customize page. The page warns before leaving with unsaved edits. Media uploads save immediately and report their own result.

## Social sign-in configuration

Google and GitHub sign-in are optional and configured with `GOOGLE_OAUTH_*` and `GITHUB_*` environment variables. This supports logging into Rizzzler; Rizzzler does not provide OAuth credentials or authorization endpoints for third-party applications.
