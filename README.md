English | [  Persian](README.fa.md)
# Afterland
## Project Overview
This game is designed as a university project and an interactive educational tool. Its primary goal is to introduce players to the challenges, conflicts of interest, and resource management involved in social decision-making.
## Note
The game's mechanics and feedback are simplified models intended to develop managerial intuition. They should not be interpreted as absolute scientific facts or definitive sociological laws.
## Target Audience

The target audience for this game consists of individuals who want to explore the fundamental concepts of social governance, understand conflicts of interest, and experience the challenges of policymaking and decision-making through an interactive environment.

### 1. Primary Audience

#### Beginners & Curious Learners

Individuals who are interested in gaining an introductory understanding of social management, governance, conflicts of interest, and decision-making processes.

#### Educators & Instructors

Teachers, professors, and educational professionals looking for an interactive supplemental tool to demonstrate social management and governance challenges in an educational environment.

### 2. Secondary Audience

#### Game Designers & Simulation Enthusiasts

Individuals interested in strategic and management games, governance systems, and simulations that model human interactions and complex decision-making processes.

## Platform & Deployment

### Platform

The project will be developed exclusively as a client-side web application, accessible through modern web browsers on desktop, tablet, and mobile devices.

The interface will be fully responsive, utilizing CSS Flexbox and Grid to ensure a consistent and user-friendly experience across different screen sizes.

The application will support both Left-to-Right (LTR) and Right-to-Left (RTL) layouts to accommodate English and   Persian languages.

### Platform Scope

The project focuses exclusively on web-based delivery. Native Android and iOS applications, server-side backends, and cloud-based services are outside the scope of this project.

All game logic, interactions, and data processing will be handled directly within the user's browser.

## Technical Stack

### Website Languages

- English
-   Persian ( Persian)

### Programming & Markup Languages

- HTML5
- CSS3
- JavaScript (ES6+)
- JSON

### Main Frameworks & Libraries

- Vanilla JavaScript (Native DOM Manipulation and Game Logic)
- Pure CSS3 (Flexbox and Grid for responsive layouts)
- No heavy external frameworks or libraries.

### Database & Storage

- **Browser LocalStorage API:** Used for client-side game state persistence, saving player progress, and storing user preferences.
- **Static JSON Files:** Used to store game scenarios, policy and legislation cards, citizen demographics, dialogue data, and predefined game events.

### Technical Considerations

- **Zero Backend Dependency:** The application will operate entirely on the client side without requiring a dedicated backend, server-side processing, or a remote database.

- **Data-Driven Architecture:** Game content, including policy cards, citizen feedback, scenarios, and events, will be separated into modular JSON files to simplify content management, modification, and future expansion.

- **State Persistence:** The HTML5 `localStorage` API will be used to automatically save and restore game progress, including the current game state and player preferences.

- **Responsive Design:** The interface will adapt to different screen sizes and device types to provide a consistent user experience.

- **Bilingual Interface:** The application will support English and   Persian, including appropriate LTR and RTL layouts for each language.