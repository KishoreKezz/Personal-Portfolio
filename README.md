# Kishore V — Personal Portfolio

A cinematic, editorial portfolio for **Kishore V**, a B.Tech Information Technology student at Easwari Engineering College. The site presents education, experience, selected projects, machine-learning work, technical skills, and the in-progress Mirror Memory project.

## Highlights

- Responsive, near-monochrome interface with one accent colour and saved light/dark themes
- Interactive cover with in-browser keyword search over the portfolio
- Editorial typography using Instrument Serif, Inter, and JetBrains Mono
- Accessible focus states and reduced-motion support
- Restrained scroll reveals and consistent interactive feedback
- Local interactive preview demonstrating Mirror Memory's ingestion concepts
- Downloadable resume and direct contact links

> Mirror Memory is under development. Document ingestion, embeddings, vector storage, retrieval and memory management are implemented. Context construction, LLM integration and the end-to-end RAG workflow are not yet complete.

## Technology

- React 19
- TypeScript
- Tailwind CSS 4
- Vite 8
- Native CSS variables and React hooks

The interface uses a custom token-based design system rather than a third-party component library.

## Getting Started

### Prerequisites

- Node.js 22
- pnpm 10

### Installation

```bash
git clone https://github.com/KishoreKezz/Personal-Portfolio.git
cd Personal-Portfolio
pnpm install
pnpm dev
```

Open the local URL printed by Vite.

## Available Commands

```bash
pnpm dev      # Start the development server
pnpm build    # Create a production build
pnpm preview  # Preview the production build
pnpm format   # Format the codebase with oxfmt
```

## Project Structure

```text
src/
├── components/       # Portfolio sections and interactive experiences
├── hooks/            # Shared scroll-reveal behavior
├── imports/          # Source-controlled visual assets
├── App.tsx           # Page composition and theme state
├── index.css         # Design tokens, typography, and global interactions
└── main.tsx          # React entry point
public/
└── Kishore_V_Resume.pdf
```

## Contact

- [GitHub](https://github.com/KishoreKezz)
- [LinkedIn](https://www.linkedin.com/in/kishore-v-ml)
- [Email](mailto:kish2008.orev@gmail.com)
