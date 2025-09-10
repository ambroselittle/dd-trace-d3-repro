# Issue: dd-trace interferes with d3-format SI formatting, causing undefined suffixes

**Environment:**

- Node.js version: v22.17.0
- dd-trace version: ^5.61.1
- d3-format version: ^3.1.0
- OS: Reproduced on Mac as well as cimg/node:22.17.0-browsers container in CircleCI

**Description:** When dd-trace is loaded via `--import dd-trace/register.js`, it interferes with
d3-format's SI formatting functions, causing the suffix (k, M, G, etc.) to become `undefined`
instead of the expected letter.

This CLI import is
[required by dd-trace for Vitest](https://docs.datadoghq.com/tests/setup/javascript/?tab=vitest).

But we can repo here w/o using Vitest.

**Minimal Reproduction:**

1. Run without dd-trace:

```bash
node test.js
```

**Produces:**

```
Testing d3-format SI formatting:
1200 -> 1.2k
1243200 -> 1.243M
1240000000 -> 1.24G
```

1. Run with dd-trace:

```bash
NODE_OPTIONS="--import dd-trace/register.js" node test.js
```

**Produces:**

```
Testing d3-format SI formatting:
1200 -> 1.2undefined
1243200 -> 1.243undefined
1240000000 -> 1.24undefined
```
