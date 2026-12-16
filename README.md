# Elizabeats

DJ radio program for assembling and playing a queue from local audio or YouTube Music.

Written in Rust using [GPUI Kit](https://gpui-kit.com).

## Development

Use Node.js 24 and pnpm 12. Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm exec cargo run -p elizabeats
pnpm --filter elizabeats-web dev
```

The workspace includes the website and BotGuard's JavaScript bundle. pnpm
also installs the pinned Rust toolchain and vendors the Cargo dependencies
under `.pnpm/`. JavaScript packages share `pnpm-lock.yaml`. Rust crates still
use `Cargo.lock`. Rerun the install after pulling dependency changes.

For website work alone, use
`ELIZABEATS_INSTALL_CARGO=false pnpm --filter elizabeats-web install --frozen-lockfile`.
You can also build the app directly with Cargo and rustup. BotGuard installs
its own JavaScript dependencies on the first build.
