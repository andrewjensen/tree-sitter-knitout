# Contributing

## Getting started

Install the [tree-sitter cli](https://github.com/tree-sitter/tree-sitter/tree/master/crates/cli).

Generate the parser:

```sh
tree-sitter generate
```

Remember to regenerate after edits.

Run the tests:

```sh
tree-sitter test
```

Watch for edits with [watchexec](https://github.com/watchexec/watchexec) and run the tests:

```sh
watchexec \
  --watch grammar.js \
  --watch test \
  --clear=reset \
  "tree-sitter generate && tree-sitter test"

```

## Publishing (maintainers only)

Update the version:

```sh
tree-sitter version --bump <major|minor|patch>
```
