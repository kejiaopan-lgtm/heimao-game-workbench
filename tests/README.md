# Tests

The test runner is a small WKWebView harness. It runs the application HTML in
memory, executes a test JS file, and writes JSON results (plus an optional
screenshot).

```bash
clang -fobjc-arc -fmodules -framework Cocoa -framework WebKit \
  v4-harness.m -o v4-harness

./v4-harness \
  "$PWD/../index.html" \
  "$PWD/v4-newgames.test.js" \
  - /tmp/result.json
```

Arguments:

1. built `index.html`
2. test JS file
3. workspace JSON file, or `-` for an empty/seed workspace
4. path for JSON result
5. optional screenshot path

## Data fixtures

Some regression tests are written against private workspace snapshots, for
example `workspace-before-v4.json`. Those snapshots contain real project
records and are **not committed** to this repository. Set up your own local
workspace copy and pass it as argument 3 to run those tests.

Self-contained tests that use `-` include:

- `v4-fresh.test.js`
- `v4-newgames.test.js`
- `v4-expanded.test.js`
- `v4-physics-input.test.js`

The new-mode tests check the actual game engines (riddle answering, line
drawing/ball physics, colour-difference grid) as well as the v4 project flow.
