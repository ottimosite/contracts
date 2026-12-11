# @ottimo/contracts

Shared, dependency-free types and facts for the Ottimo repositories.

This package owns:

- the domain models used by the app, the API and the audit engine;
- the five live audit categories (`AuditCategory`), distinct from the broader
  app `Category` which also includes the not-yet-collected `usability` category;
- published plan names, prices and inclusions;
- URL validation and canonicalisation.

It deliberately has no runtime dependencies, no framework imports, no Supabase,
no Netlify and no browser APIs beyond the standard `URL` global. If a change here
behaves differently at runtime, it belongs in the package that owns the behaviour.

## Commands

```bash
npm install
npm run build
npm test
npm run typecheck
```