# Playwright bug report

To reproduce:

```sh
npm i
npm run test:ui
```

See projects order in console:

```txt
[
  'dev-setup',
  'dev',
  'staging-setup',
  'staging',
  'production-setup',
  'production'
]
```

Whilst in the UI project selector, they are sorted seemingly randomly.
