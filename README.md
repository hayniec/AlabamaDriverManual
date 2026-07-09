# Alabama Driver Manual Study Suite

An interactive, high-fidelity, and fully responsive study platform designed to prepare prospective drivers for the Alabama Law Enforcement Agency (ALEA) written driver license knowledge test.

## Key Features

- **Practice Exam & Mock Test Engine**:
  - **Quick Quiz**: 15 random questions for a quick study session.
  - **Full Mock Exam**: 30 random questions mirroring the size and scope of the actual DMV permit test.
  - **DUI Review Mode**: Easily review only the questions you answered incorrectly.
  - **Frictionless Feedback**: Instant choice highlighting with detailed legal explanations referencing Alabama traffic laws.
  - **Visual Progress Indicator**: Real-time progress bar tracking completed questions.

- **Interactive Study Guide**:
  - Structured, readable reading panels divided by official Alabama manual chapters.
  - Pervasive search filter to quickly jump to topics.
  - Individual chapter completion checks saved to `localStorage` to visualize reading progress.

- **Vector Road Signs Library**:
  - Scalable vector graphics (SVG) rendering key regulatory, warning, and guide signs without any external assets.
  - Detailed descriptions of sign definitions, placement, and shapes (octagon, inverted triangle, pentagon, etc.).
  - Category-based filter chips and search bar.

- **Analytics Dashboard**:
  - **Readiness Rating Gauge**: Dynamic circular progress meter showing average scores.
  - **Performance Log**: Chronological table showing past exam scores, times, and passing results.
  - **Score History Chart**: HTML/CSS visual bar chart tracking scores over time.

---

## Technology Stack

- **Core Structure**: HTML5 (semantic, accessible, SEO optimized).
- **Styling**: Modern CSS3. Custom variables for smooth Light/Dark mode transitions, glassmorphic panels, and responsive grid layouts.
- **Client Logic**: Vanilla Javascript ES6. Runs entirely client-side with zero build tools, package managers, or server requirements.
- **State Persistence**: Uses `localStorage` to save exam history, study guides completion, and theme preferences.

---

## How to Run

1. Simply open [index.html](index.html) directly in any modern web browser.
2. Alternatively, run a local web server (e.g., using VS Code Live Server extension or `python -m http.server 8000`) for the best local testing experience.
