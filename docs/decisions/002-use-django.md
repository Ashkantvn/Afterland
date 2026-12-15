# ADR-002: Use Django as the Backend Framework

- **Status:** Rejected

## Context

Django was considered as a potential backend framework for handling application logic, data management, and server-side operations.

However, developing and integrating a backend would increase the overall development time and introduce additional implementation and configuration requirements.

Given the project's limited timeline and client-side architecture, a backend framework is not necessary for the current scope.

## Decision

The use of Django was rejected in favor of a client-side architecture implemented with Vanilla JavaScript.

All game logic and interactions will be handled directly within the browser.

## Alternatives Considered

- Vanilla JavaScript (Client-side implementation)

## Consequences

### Positive Consequences
- Faster development and implementation.
- No backend setup or configuration required.
- Reduced development complexity.
- Simplified deployment and maintenance.

### Negative Consequences
- No server-side processing.
- Limited support for centralized user management.
- No built-in authentication or multi-user functionality.