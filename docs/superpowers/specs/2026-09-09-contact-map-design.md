# Contact map URL

## Scope

Update the contact page's existing location map to use the Google Maps embed URL supplied by the owner.

## Design

Keep the current `ContactPage` iframe rendering and all existing accessibility and loading attributes. Replace only the `mapUrl` value in `src/data/website/contact.ts`; the existing data-driven flow will display the new map without component or layout changes.

## Verification

Run the repository typecheck and formatter/linter check. Confirm the supplied URL is the location's `mapUrl`.
