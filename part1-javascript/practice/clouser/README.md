# Closures

Status: 🟢 done

## Definition

A closure is a function together with a reference to the variables from the scope where it was written. The function keeps access to them even after the outer function has finished.

Closures are used to:

- remember data between calls;
- keep that data hidden from outside code.

## Examples

| File                                             | What it shows                                                  |
| ------------------------------------------------ | -------------------------------------------------------------- |
| [01-counter.js](01-counter.js)                   | Counter: each call of the outer function creates its own scope |
| [02-adder-multiplier.js](02-adder-multiplier.js) | Function factories: `n` is remembered, `x` comes with the call |
| [03-shadowing.js](03-shadowing.js)               | Shadowing mistake: a parameter hides the outer variable        |
| [04-loop-var-let.js](04-loop-var-let.js)         | Loop with `var` and `let`: why 3, 3, 3 and 0, 1, 2             |

| [05-callback-this.js](05-callback-this.js)
