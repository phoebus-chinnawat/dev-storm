
# DevStorm SWOT Game

**DevStorm SWOT** is a moderator-led strategic brainstorming tool designed for software development teams. It gamifies the process of architectural planning and crisis management by forcing teams to analyze scenarios using SWOT (Strengths, Weaknesses, Opportunities, Threats) and adapt to sudden, randomly generated threats.

## 🎮 Game Features

*   **Dual Team Mode**: Support for Single Team or Two Teams (Alpha vs Bravo) to compete or collaborate.
*   **AI-Powered Scenarios**: Uses Google Gemini to generate unique, realistic technical scenarios based on modern tech stacks (Cloud, DevOps, Security, etc.).
*   **SWOT Analysis Phase**: Teams receive a random set of Strengths, Weaknesses, Opportunities, and Targets to build their strategy.
*   **Chaos Trigger**: A "Threat" phase injects a random critical failure (e.g., Data Breach, Key Staff Departure) that forces teams to pivot their strategy immediately.
*   **Timer & Phases**: Built-in timer and structured game phases (Lobby -> Analysis -> Pitch -> Threat -> Final Pitch -> Report).

## 🕹️ How to Play

1.  **Lobby**: Configure team names, difficulty, and toggle AI on/off.
2.  **Phase 1 (SWOT)**:
    *   The system generates a scenario (e.g., "Legacy System Overhaul").
    *   Teams receive 1 card for each SWOT category.
    *   *Goal*: Build a roadmap to achieve the **Target** using **Strengths** and **Opportunities**, while mitigating **Weaknesses**.
3.  **Presentation 1**: Teams pitch their initial strategy.
4.  **Phase 2 (Threat)**:
    *   The Moderator triggers a **Threat**.
    *   A critical issue occurs (e.g., "Budget Cut 50%").
    *   *Goal*: Pivot the strategy to survive the threat while still attempting to meet the original target (or a revised one).
5.  **Final Pitch**: Teams present their revised crisis-management strategy.
6.  **Summary**: A battle report is generated for review.

## 🛠️ Tech Stack

*   **Frontend**: React (TypeScript), Tailwind CSS
*   **AI**: Google Gemini API (`@google/genai`)
*   **Icons**: Lucide React
*   **Build Tool**: Vite (implied by structure)

## 🚀 Setup

1.  Clone the repository.
2.  Install dependencies: `npm install`
3.  Set your API Key: `export API_KEY="your_gemini_api_key"`
4.  Run the dev server: `npm run dev`
