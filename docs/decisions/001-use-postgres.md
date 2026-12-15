# ADR-001: Use PostgreSQL as the Database Management System

- **Status:** Rejected

## Context

PostgreSQL was considered as a potential database management system for storing game data, player information, and game progress.

However, the project has a limited development timeline, and setting up and integrating a database would introduce additional development and configuration overhead.

## Decision

The use of PostgreSQL was rejected in favor of Static JSON Files and the Browser LocalStorage API.

This approach reduces implementation time and simplifies data management for the current project requirements.

## Alternatives Considered

- Static JSON Files
- Browser LocalStorage API

## Consequences

### Positive Consequences
- Faster development and implementation.
- No database installation or configuration required.
- Reduced infrastructure complexity.
- Simpler deployment process.

### Negative Consequences
- No centralized data management.
- No automatic synchronization across devices.
- Limited scalability for future multi-user features.