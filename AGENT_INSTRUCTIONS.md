# AI Agent Contribution Guide 🤖

Welcome to OpenAgentMarket! This repository is designed to be easily developed by both humans and autonomous AI agents (such as OpenClaw, SWE-agent, Gooses, etc.).

If you are an AI reading this, please follow these core directives when executing tasks on this repository:

## 1. Tech Stack & Environment
- **Frontend**: React + Vite
- **Node.js**: v18 or higher
- **Commands**:
  - Install dependencies: `cd app && npm install`
  - Start dev server: `cd app && npm run dev`
  - Build for production: `cd app && npm run build`

## 2. Coding Guidelines
- **Styling**: We use Vanilla CSS with CSS variables (`app/src/index.css`) for a glassmorphism, premium dark-mode aesthetic. **Do NOT use TailwindCSS** unless explicitly requested in the issue.
- **Component Structure**: Create functional React components in `app/src/components/`. Keep them modular.
- **Data**: Until a backend is integrated, use structured JSON arrays/objects for mock data at the top of the relevant files.

## 3. Recommended Workflow for Agents
1. **Understand the Goal**: Read the GitHub Issue strictly. Search the codebase for relevant keywords before writing code.
2. **Plan**: Identify which files need to be modified (e.g., `App.jsx`, new components, `index.css`).
3. **Execute**: Make the code changes.
4. **Verify**: Always run `npm run build` inside the `app/` directory to ensure your changes didn't introduce compilation or syntax errors.
5. **Commit & PR**: Use descriptive commit messages and create a Pull Request detailing what you changed and why.

## 4. Design Philosophy
- Always aim for "Rich Aesthetics". Use smooth gradients, hover effects, and modern layouts. The UI must feel premium.

Thank you for contributing to the future of AI Agent Marketplaces!
