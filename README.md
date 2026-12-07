# Launchpad JS starter

Practise the JavaScript you need before React. There are 12 short exercises. Each one is about a small Kenyan business: salon prices in KSh, bookings, and M-Pesa-style payments.

Every exercise has tests. The tests **fail on purpose** until you write the code. Your job is to make them pass, one at a time.

## What you need

- A laptop with [Node.js](https://nodejs.org) version 20 or newer. Check with `node -v`.
- Git and a GitHub account.
- A code editor, such as VS Code.

## How to start

1. On GitHub, click **Use this template** → **Create a new repository**. Give it a name.
2. Clone your copy to your laptop:
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```
3. Install (there are no extra libraries, so this is quick):
   ```bash
   npm install
   ```
4. Run one exercise:
   ```bash
   npm run one 01
   ```
5. Open `exercises/01-variables/variables.js`, read the comment at the top and write your code. Run the command again until it passes.

Other useful commands:

| Command | What it does |
| --- | --- |
| `npm test` | Runs every exercise. You will see many failures at first. That is normal. |
| `npm run one 03` | Runs only exercise 03. |
| `node --test exercises/03-objects/objects.test.js` | Same thing, written out in full. |

Commit and push after each exercise, so your progress is saved on GitHub.

## Tasks

Do them in order. Each one builds on the one before. Do not change the `.test.js` files.

1. **Variables and template strings**: `exercises/01-variables`
   Done when `npm run one 01` shows all tests passing.
2. **Functions and arrow functions**: `exercises/02-functions`
   Done when `npm run one 02` passes and `applyDiscount` is an arrow function.
3. **Objects**: `exercises/03-objects`
   Done when `npm run one 03` passes, without changing the object you were given.
4. **Arrays and map**: `exercises/04-map`
   Done when `npm run one 04` passes using `map()`, not a `for` loop.
5. **filter**: `exercises/05-filter`
   Done when `npm run one 05` passes.
6. **reduce**: `exercises/06-reduce`
   Done when `npm run one 06` passes using `reduce()`.
7. **find, some and every**: `exercises/07-find-some`
   Done when `npm run one 07` passes.
8. **Destructuring and spread**: `exercises/08-destructuring-spread`
   Done when `npm run one 08` passes, with no `push`.
9. **Modules (import and export)**: `exercises/09-modules`
   Done when `npm run one 09` passes, with one named import, two named exports and one default export.
10. **Sorting and dates**: `exercises/10-sorting-dates`
    Done when `npm run one 10` passes and the original arrays are not changed.
11. **async and await**: `exercises/11-async-await`
    Done when `npm run one 11` passes.
12. **Errors with try/catch**: `exercises/12-errors`
    Done when `npm run one 12` passes.

**Finished?** Run `npm test`. You are done when it says `fail 0`.

## Reading a failing test

When a test fails you will see something like:

```
expected: 'KSh 1500'
actual: undefined
```

- **expected** is what the test wanted your function to return.
- **actual** is what your function really returned. `undefined` usually means you forgot `return`.

Open the `.test.js` file next to your exercise. Each `test(...)` shows exactly what goes in and what should come out.

## Using AI on this project

AI tools can help you learn faster, or stop you learning at all. Follow these rules:

- **Ask the AI to explain and give hints, not to do the whole task.** Good: "What does reduce do? Give me a tiny example that is not my exercise." Bad: "Solve exercise 06."
- **Understand every line** you keep. If you can't explain a line to a friend, ask the AI to explain it, or rewrite it yourself.
- **Never paste secrets** (passwords, API keys, M-Pesa PINs, tokens) into an AI chat.
- Free tools are fine, for example [OpenCode](https://opencode.ai) or [GitHub Copilot Free](https://github.com/features/copilot).

This project has an `AGENTS.md` file. Many AI coding tools read it and will give you hints instead of full answers.

## Show it off

When you finish, edit the README of **your copy** and add:

1. A screenshot of `npm test` showing `fail 0`.
2. A link to your repo (this project has no website, so the repo link is your live link).
3. Three lines on what you learned. For example: "reduce was hard until I...".

## License

MIT. See [LICENSE](LICENSE).
