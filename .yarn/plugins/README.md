# Yarn plugins

Arima checks in both plugins so Yarn can load them from the paths in `.yarnrc.yml`.

- `@yarnpkg/plugin-typescript` helps manage `@types` dependencies.
- `@yarnpkg/plugin-interactive-tools` provides `yarn upgrade-interactive`, which runs when you use `yarn update`.

After changing Yarn versions, run `yarn plugin runtime` from the project root to check that both plugins load.
