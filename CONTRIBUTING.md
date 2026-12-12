# Contributing to @ottimo/contracts

This package owns shared domain types, the five live audit categories, published
plan facts and URL validation/canonicalisation. It deliberately has no runtime
dependencies and no framework, Supabase, Netlify or browser APIs beyond the
standard `URL` global.

## Local setup

```bash
npm install
npm run build
npm test
npm run typecheck
```

The source is small and readable in full. After editing, rebuild before
consuming the package: `dist/index.js` and `dist/index.d.ts` are build output,
not the source of truth.

## Pull requests

A change is ready when build, tests and typecheck pass. If a domain shape, plan
fact or URL rule changes, update every consumer (`@ottimo/engine`,
`@ottimo/api` and the app) and its tests in the same change. Do not move
scoring, collection, persistence or UI behavior into contracts; keep this
package data-only and pure.

The package is consumed locally by file/workspace dependency and is not published
to a registry in this workflow. Its public export surface is the compatibility
boundary; treat it as such.

Documentation changes go through the same branch → PR → CI flow and should keep
this README accurate to the source and consumers.

## License

This package is MIT licensed. See `LICENSE`. By contributing, you agree that
your contributions are licensed under the same MIT license.