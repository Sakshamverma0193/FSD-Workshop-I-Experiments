# Experiment 01: Node.js Event-Driven Programming and Event Loop

- **Course Outcome:** CO1
- **Knowledge Level:** K2 (Understand)
- **Curriculum Exp. No.:** 1

## Aim / Problem Statement

Create a custom `EventEmitter` that triggers `"greet"` or `"exit"`, simulate DOM-like event handling in Node.js using the `events` module, and visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Objectives

- Explain event-driven programming and event emitters.
- Register and invoke custom event listeners.
- Distinguish synchronous code, `process.nextTick()`, timers (`setTimeout`), and immediate (`setImmediate`) callbacks.

## Requirements / Prerequisites

- Node.js LTS (tested with `v24.13.1`)
- npm (tested with `11.8.0`)
- No external npm dependencies required (uses built-in `events` module).

## Concepts Demonstrated

- Built-in `events` module (`EventEmitter`)
- Registering listeners with `.on()` and triggering them with `.emit()`
- Multiple listeners bound to the same event (`click`)
- Synchronous execution stack vs. `process.nextTick()` queue vs. event loop phases (`timers` and `check`)

## Files and Folder Explanation

- `package.json` — Package manifest with `"type": "module"` and `"start": "node event-demo.js"`.
- `event-demo.js` — Main script implementing custom `greet`/`exit` events, simulated button `click` listeners, and event-loop scheduling demo.
- `README.md` — Documentation for Experiment 01.

## Installation / Setup

```bash
cd Experiment-01-Event-Loop
```

No `npm install` step is needed because only Node.js built-in modules are used.

## How to Run

```bash
node event-demo.js
```

Or using the npm script:

```bash
npm start
```

## Expected Output (Sample from Manual)

```text
Hello, Student!
Exit event received with code 0.
Listener 1: button clicked
Listener 2: update interface
1. Synchronous start
5. Synchronous end
2. process.nextTick callback
3. setTimeout callback
4. setImmediate callback
```

> **Note:** `setTimeout(fn, 0)` and `setImmediate(fn)` may appear in **either order** when scheduled from the main module because timer expiration depends on process performance and timing.

## Actual Verification Performed

- **Environment:** Windows PowerShell, Node.js `v24.13.1`, npm `11.8.0`
- **Command:** `node event-demo.js` (executed 3 consecutive times)
- **Observed Results:**
  - `greet` and `exit` custom events fired with expected arguments (`"Student"` and `0`).
  - Both `click` listeners ran in registration order.
  - `1. Synchronous start` and `5. Synchronous end` always ran before any queued callback.
  - `2. process.nextTick callback` always ran before `setTimeout` and `setImmediate`.
  - Runs 1 and 3 printed `4. setImmediate callback` before `3. setTimeout callback`, while Run 2 printed `3. setTimeout callback` before `4. setImmediate callback` — confirming non-deterministic ordering from the main module.
- **Status:** Verified (exit code `0`).

## Output Screenshot

- [`../output/Experiment-01.png`](../output/Experiment-01.png)

## Common Errors and Troubleshooting

- **`SyntaxError: Cannot use import statement outside a module`**: Ensure `"type": "module"` is present in `package.json`.
- **Order of `setTimeout` and `setImmediate` differs**: Expected behavior when both are scheduled in the top-level main module. Inside an I/O callback, `setImmediate` always runs before `setTimeout(..., 0)`.

## Result

The custom `EventEmitter` successfully handled `greet` and `exit` events, simulated DOM-like multiple `click` listeners, and demonstrated the execution order between synchronous code, `process.nextTick()`, `setTimeout(0)`, and `setImmediate()`.

## Viva Preparation

1. **What is an `EventEmitter` in Node.js?**  
   A class in the built-in `events` module that implements the observer pattern, letting objects emit named events and invoke registered listener callbacks.
2. **Are `EventEmitter` listeners executed synchronously or asynchronously?**  
   Synchronously, in the exact order they were registered when `.emit()` is called.
3. **Why does `process.nextTick()` execute before `setTimeout(0)` and `setImmediate()`?**  
   The `nextTickQueue` is drained immediately after the current synchronous operation completes, before the event loop moves on to the `timers` or `check` phase.
4. **Why is the relative order of `setTimeout(0)` and `setImmediate()` not guaranteed in the main module?**  
   Because `setTimeout(..., 0)` is internally clamped (to ~1 ms), so whether the timer phase has already expired when the event loop starts depends on system timing.
