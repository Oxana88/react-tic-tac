# Tic-Tac-Toe — Interactive Chalkboard Game

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deployment-GitHub%20Pages-222222?logo=github&logoColor=white)

A browser-based implementation of the classic Tic-Tac-Toe game featuring a chalkboard-inspired interface, animated chalk strokes, procedural sound effects, and interactive move history.

Built with React and JavaScript to explore component-based architecture, state management, SVG animations, and browser-native audio synthesis.

**[Play the Live Demo](https://oxana88.github.io/react-tic-tac/)**

## Screenshots

### Gameplay

![Tic-Tac-Toe chalkboard gameplay](docs/media/gameplay.png)

### Winning State

![Winning combination and victory animation](docs/media/victory.png)

### Mobile Layout

<img src="docs/media/mobile.png" alt="Responsive mobile layout" width="350">

## About the Game

Two players take turns placing their marks on a 3×3 chalkboard.

The first player uses white chalk to draw X marks, while the second player uses green chalk to draw O marks. The active chalk indicator changes automatically after each completed move.

Each move triggers a drawing animation accompanied by a synthesized chalk-writing sound.

The first player to align three identical marks horizontally, vertically, or diagonally wins. The winning marks rotate and bounce while a victory fanfare plays.

If all nine cells are occupied without a winning combination, the game ends in a draw.

## Features

### Gameplay

- Local two-player gameplay.
- Automatic turn switching.
- Winning combination detection.
- Draw detection.
- Prevention of invalid moves.
- Input locking during drawing animations.
- New game functionality.
- Undo and redo controls.
- Interactive move history with time travel.
- Ability to continue playing from a previous move.

### User Interface

- Chalkboard-inspired visual design.
- Textured blackboard surface with a wooden frame.
- Hand-drawn blue grid.
- White and green animated chalk marks.
- Dynamic active-player indicators.
- Animated winning combinations.
- Responsive desktop and mobile layouts.
- Sound toggle.
- Reduced-motion support.

### Sound Effects

- Procedurally generated chalk-writing sounds.
- Separate sound patterns for X and O strokes.
- Synthesized victory fanfare.
- Audio playback synchronization with animations.
- No external audio files required.

## Technology Stack

| Technology        | Purpose                                      |
| ----------------- | -------------------------------------------- |
| JavaScript (ES6+) | Game logic and application behavior          |
| React 18          | Component-based user interface               |
| JSX               | Declarative UI rendering                     |
| React Hooks       | State management and lifecycle handling      |
| HTML5             | Application structure                        |
| CSS3              | Styling, responsive layouts, and animations  |
| CSS Grid          | Game board layout                            |
| Flexbox           | Interface alignment and positioning          |
| SVG               | Grid rendering and animated game marks       |
| Web Audio API     | Real-time sound synthesis                    |
| Vite              | Development server and production build      |
| ESLint            | Static code analysis                         |
| Git               | Version control                              |
| GitHub Pages      | Application hosting                          |
| npm               | Dependency management and deployment scripts |

## Technical Implementation

### Component-Based Architecture

The application is organized into reusable React components with clearly defined responsibilities.

| Component    | Responsibility                                                                       |
| ------------ | ------------------------------------------------------------------------------------ |
| `App.jsx`    | Game state, move history, turn management, victory detection, and audio coordination |
| `Board.jsx`  | Board layout, SVG grid rendering, and cell composition                               |
| `Square.jsx` | Individual cell rendering, user interaction, and chalk animations                    |
| `sound.js`   | Audio synthesis and playback control                                                 |

The application follows React's unidirectional data flow. The parent component manages the game state and passes data and event handlers to child components through props.

### State Management

The game uses React Hooks to manage application state without additional state management libraries.

- `useState` manages move history, the current move, drawing state, and sound preferences.
- `useRef` stores the animation timeout reference between renders.
- `useEffect` handles resource cleanup when the component unmounts.

The current board configuration is derived from the move history and the active move index.

This approach avoids redundant state and keeps the board, current player, and game status synchronized.

### Immutable Move History

Each move is stored as a selected cell index.

When a player navigates to an earlier move, the application reconstructs the corresponding board configuration.

If a new move is made from a previous game state, subsequent moves are discarded and a new history branch is created.

This implementation supports:

- Undo and redo operations.
- Navigation to any previous move.
- Alternative gameplay scenarios.
- Predictable state transitions.

### Game Logic

The application evaluates all eight possible winning combinations:

- Three horizontal rows.
- Three vertical columns.
- Two diagonals.

After each move, the game checks whether a winning combination has been completed or the board is full.

The winning cell indices are passed to the rendering components to trigger the corresponding animations.

Further moves are disabled when the game ends.

### SVG Drawing Animations

Game marks are rendered using SVG paths.

The drawing effect is implemented using:

- SVG path geometry.
- `stroke-dasharray`.
- `stroke-dashoffset`.
- CSS keyframe animations.
- SVG `animateMotion`.
- Staggered animation delays.

The X mark consists of two sequential diagonal strokes, while the O mark is drawn using a continuous curved path.

An animated chalk stick follows the SVG path during each move, simulating a hand-drawn effect.

### Procedural Chalk Texture

SVG filters simulate the irregular appearance of chalk on a blackboard.

The rendering pipeline combines:

- `feTurbulence` for procedural noise generation.
- `feDisplacementMap` for irregular stroke edges.
- `feColorMatrix` for texture intensity adjustments.
- `feComposite` for combining textures with SVG shapes.

The chalkboard background uses CSS gradients and procedural noise to create a textured surface.

### Audio Synthesis

Sound effects are generated dynamically using the Web Audio API.

The chalk-writing effect combines:

- Generated noise buffers.
- Band-pass filtering.
- Frequency modulation.
- Amplitude envelopes.
- Time-based audio scheduling.

The victory fanfare uses oscillators and scheduled musical notes with individual gain envelopes.

Audio is generated directly in the browser without external audio dependencies.

### Responsive Design and Accessibility

The interface adapts to different screen sizes using CSS Grid, Flexbox, relative measurement units, and media queries.

Accessibility considerations include:

- Semantic HTML buttons.
- Keyboard navigation.
- Accessible cell labels.
- Screen reader announcements for game status.
- Visible keyboard focus indicators.
- Sound controls.
- Support for `prefers-reduced-motion`.

## Application Architecture

```mermaid
flowchart TD
    A[User Interaction] --> B[React App]
    B --> C[Game State]
    C --> D[Move History]
    D --> E[Board Reconstruction]
    E --> F[Winner and Draw Detection]
    F --> G[Board Component]
    G --> H[Square Components]
    H --> I[SVG Animations]
    B --> J[Web Audio API]
    J --> K[Chalk Sound Effects]
    J --> L[Victory Fanfare]
```

## Project Structure

```text
react-tic-tac/
├── docs/
│   └── media/
│       ├── gameplay.png
│       ├── victory.png
│       └── mobile.png
├── src/
│   ├── assets/
│   │   ├── Caveat.ttf
│   │   └── OFL.txt
│   ├── components/
│   │   ├── Board.jsx
│   │   └── Square.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   └── sound.js
├── index.html
├── eslint.config.js
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 22
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/Oxana88/react-tic-tac.git
```

```bash
cd react-tic-tac
```

### Install Dependencies

```bash
npm ci
```

### Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

The default development URL is:

http://localhost:5173/react-tic-tac/

### Run Static Code Analysis

```bash
npm run lint
```

### Create a Production Build

```bash
npm run build
```

The optimized production files are generated in the `dist` directory.

### Preview the Production Build

```bash
npm run preview
```

## Deployment

The application is deployed to GitHub Pages using Vite and the `gh-pages` npm package.

The Vite configuration defines the repository-specific base path.

```javascript
base: '/react-tic-tac'
```

To build and deploy the application:

```bash
npm run deploy
```

The `predeploy` script automatically generates a production build before publishing the contents of the `dist` directory to the `gh-pages` branch.

## Automated Tests and CI

[View Game CI runs](https://github.com/Oxana88/react-tic-tac/actions/workflows/ci.yml)

Run these commands from the repository root with Node.js 22.

```bash
npm ci
npm run lint
npm test
npm run build
npx playwright install --only-shell chromium
npm run test:e2e
```

- **Vitest and React Testing Library** run 16 component tests in jsdom. Fake timers control the 700 ms drawing interval. Tests cover all eight winning lines, draws, turn locking, history branching, reset and audio calls. Use `npm run test:watch` while editing.
- **Playwright** runs two Chromium tests against the production build. It starts Vite Preview on port 4174 and checks a complete game, restart and a phone-sized viewport. Rebuild after source changes.
- **GitHub Actions** runs lint, component tests, the build and browser tests on pushes and pull requests. Download the browser traces from a failed run for debugging. Deployment stays manual.

Check the sound quality and animation timing by playing a round with audio enabled. The component tests mock the audio module.

## Manual Testing Scenarios

| Test scenario                   | Expected result                                                   |
| ------------------------------- | ----------------------------------------------------------------- |
| Start a new game                | An empty board is displayed and X moves first                     |
| Select an empty cell            | The corresponding mark is animated                                |
| Select an occupied cell         | The existing mark remains unchanged                               |
| Click during an animation       | Additional moves are prevented                                    |
| Complete a horizontal line      | The correct winner is detected                                    |
| Complete a vertical line        | The correct winner is detected                                    |
| Complete a diagonal line        | The correct winner is detected                                    |
| Fill the board without a winner | A draw is declared                                                |
| Complete a winning combination  | Winning marks animate and the fanfare plays when sound is enabled |
| Undo a move                     | The previous board state is restored                              |
| Redo a move                     | The next recorded board state is restored                         |
| Play from an earlier move       | Subsequent move history is replaced                               |
| Disable sound                   | Audio playback stops                                              |
| Restart during an animation     | The board resets and pending playback stops                       |
| Resize the viewport             | The board adapts to the available screen space                    |

## Design Decisions and Trade-offs

### Local State Management

React's built-in state management is sufficient for the current application scope. Introducing an external state management library would add unnecessary complexity.

### SVG-Based Rendering

SVG provides scalable graphics, precise control over individual strokes, and native support for path-based animations.

### Procedural Audio

The Web Audio API enables dynamic sound generation and synchronization with gameplay events while avoiding additional audio assets.

### Derived Game State

Reconstructing the board from move history simplifies undo, redo, and time-travel functionality. The computational overhead is negligible for a 3×3 board.

### Client-Side Architecture

The application runs entirely in the browser and requires no backend infrastructure.

Game history is stored in memory and is cleared when the page is refreshed.

## Future Improvements

- Single-player mode with a Minimax-based AI opponent.
- Configurable difficulty levels.
- Persistent game statistics using localStorage.
- Multiplayer support using WebSockets.
- English and Russian localization.
- Customizable chalkboard themes.

## Learning Outcomes

This project demonstrates practical experience with:

- React functional components and Hooks.
- Component composition and props.
- Immutable state updates.
- Event-driven programming.
- Derived state and conditional rendering.
- Game state transitions.
- SVG graphics and animation.
- Procedural audio generation.
- Responsive web design.
- Browser accessibility features.
- Frontend build and deployment workflows.

## Acknowledgements

The project was initially inspired by the official [React Tic-Tac-Toe Tutorial](https://react.dev/learn/tutorial-tic-tac-toe).

The original concept was extended with a custom chalkboard interface, animated SVG rendering, procedural sound effects, enhanced move history, and responsive layouts.

Typography uses the [Caveat](https://fonts.google.com/specimen/Caveat) typeface, distributed under the SIL Open Font License.

## Author

**Oksana Kormilitsyna**

[GitHub Profile](https://github.com/Oxana88) · [Live Demo](https://oxana88.github.io/react-tic-tac/)
