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

## Local development

This is a dependency-free package: no React, Supabase, Netlify or browser APIs
beyond the standard `URL` global. The source is small and deliberately easy to
read in full.

- `src/categories.ts` — audit categories and the app's broader category union.
- `src/domain.ts` — shared domain models.
- `src/plans.ts` — published plan names, prices and inclusions.
- `src/url.ts` — URL validation and canonicalisation.
- `src/index.ts` — public exports.

After editing, rebuild before consuming the package:

```bash
npm run build   # emits dist/index.js and dist/index.d.ts
npm test
npm run typecheck
```

`dist` is build output and is not the source of truth. Consumers (the app, API
and engine) use the built `dist` through their `file:`/workspace dependencies;
the app's Netlify prep builds this package before the app build.

## Consuming and changing it

The package is consumed by `@ottimo/engine`, `@ottimo/api` and the app. If a
change alters a domain shape, plan fact or URL rule, update every consumer and
its tests in the same change. Do not move behaviour into contracts: contracts
own data shapes and pure facts, not scoring, collection, persistence or UI.

The package is currently consumed locally by file path/workspace and is not
published to a registry in this workflow. Its version is `0.1.0`; treat the
public export surface as the compatibility boundary.

## Troubleshooting

- **Consumers see old types/behaviour** — rebuild the package; `dist` must be
  newer than the source change.
- **A runtime error appears only in a consumer** — check whether the change
  actually belongs in contracts (a shape/fact) or in the package that owns the
  behaviour (engine, API or app).
- **Tests fail after a plan/URL change** — update the plans/URL tests and any
  consumer fixtures that depend on the published values.

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup and pull-request rules. This
package is MIT licensed; see [LICENSE](LICENSE).