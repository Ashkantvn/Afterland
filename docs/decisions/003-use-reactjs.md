# ADR-003: Use React as the Frontend Library

- **Status:** Rejected

## Context

React was considered as a potential frontend library for building and managing the application's user interface.

However, introducing React would require additional project setup, dependency management, and familiarity with its component-based architecture.

Considering the project's limited development timeline and relatively straightforward interface requirements, using React would introduce unnecessary overhead for the current scope.

## Decision

The use of React was rejected in favor of Vanilla JavaScript and native DOM manipulation.

CSS3, Flexbox, and Grid will be used to implement the responsive user interface.

## Alternatives Considered

- Vanilla JavaScript
- Pure CSS3

## Consequences

### Positive Consequences
- Faster initial development.
- No additional frontend framework dependencies.
- Simpler project structure.
- Direct control over DOM manipulation.

### Negative Consequences
- More manual DOM management.
- No built-in component architecture.
- UI complexity may become harder to manage as the project grows.