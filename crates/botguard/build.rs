//! Builds the webview helper's JS bundles (youtubei.js, bgutils-js) from
//! `js/` into Cargo's `OUT_DIR`, where `src/helper.rs` embeds them.
//!
//! A standalone Cargo build installs only BotGuard's JS dependencies.

use std::path::{Path, PathBuf};
use std::process::Command;

fn main() {
    if let Err(message) = bundle() {
        // One `cargo::error` per line: Cargo doesn't show a build script's
        // own output when it reports errors this way.
        for line in message.lines() {
            println!("cargo::error={line}");
        }
    }
}

fn bundle() -> Result<(), String> {
    let manifest_dir = PathBuf::from(std::env::var_os("CARGO_MANIFEST_DIR").unwrap_or_default());
    let out_dir = PathBuf::from(std::env::var_os("OUT_DIR").unwrap_or_default());
    let js = manifest_dir.join("js");
    let workspace = manifest_dir
        .ancestors()
        .find(|dir| dir.join("pnpm-workspace.yaml").is_file())
        .ok_or_else(|| format!("No pnpm workspace found above {}", manifest_dir.display()))?;

    for path in ["js/src", "js/build.mjs", "js/package.json"] {
        println!("cargo::rerun-if-changed={path}");
    }
    for file in ["package.json", "pnpm-lock.yaml", "pnpm-workspace.yaml"] {
        println!("cargo::rerun-if-changed={}", workspace.join(file).display());
    }

    run(
        "pnpm",
        &[
            "--filter",
            "elizabeats-botguard-js",
            "install",
            "--frozen-lockfile",
        ],
        &js,
    )?;
    run("node", &["build.mjs", &out_dir.to_string_lossy()], &js)
}

/// Runs `name` in `dir`. On failure, the error includes the end of the
/// program's output, so CI logs show what went wrong.
fn run(name: &str, args: &[&str], dir: &Path) -> Result<(), String> {
    let output = spawn(name, args, dir).map_err(|error| {
        format!(
            "could not run `{name}` ({error}). Building Elizabeats needs Node 22+ and pnpm 12 \
             to bundle the YouTube JavaScript (crates/botguard/js); install them and build again."
        )
    })?;
    if output.status.success() {
        return Ok(());
    }
    let text = format!(
        "{}{}",
        String::from_utf8_lossy(&output.stdout),
        String::from_utf8_lossy(&output.stderr)
    );
    let lines: Vec<&str> = text
        .lines()
        .filter(|line| !line.trim().is_empty())
        .collect();
    let tail = lines[lines.len().saturating_sub(30)..].join("\n");
    Err(format!(
        "`{name}` failed ({}) while building crates/botguard/js:\n{tail}",
        output.status
    ))
}

/// Starts `name`, falling back to its `.cmd` shim on Windows (where tools
/// installed through npm are `.cmd` files rather than executables).
fn spawn(name: &str, args: &[&str], dir: &Path) -> std::io::Result<std::process::Output> {
    // Cargo is already compiling the workspace. A pnpm filter alone would
    // still install the Rust toolchain and vendor every crate.
    let start = |executable: &str| {
        Command::new(executable)
            .args(args)
            .current_dir(dir)
            .env("ELIZABEATS_INSTALL_CARGO", "false")
            .output()
    };
    match start(name) {
        Err(error) if cfg!(windows) && error.kind() == std::io::ErrorKind::NotFound => {
            start(&format!("{name}.cmd"))
        }
        other => other,
    }
}
