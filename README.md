# Product Studio: Smart Content Editor

Product Studio is a modern, high-fidelity React application designed to help users optimize product metadata through AI-driven insights and live previews. It features a Smart Content Editor paired with real-time live previews for Google Search Snippets and Social Media Cards, ensuring enterprise-grade SEO and social sharing optimization.

## 🌟 Features

- **Smart Content Editor**: Intuitive, real-time input fields for Page Title, Meta Description, Image URL, and Canonical URL.
- **Live Real-time Previews**: Instantly visualize how your dynamic metadata will appear on:
  - Google Search Snippets
  - Social Media Cards (Twitter/X, Facebook, LinkedIn, etc.)
- **Character Count Validation**: Visual feedback and progress bars to ensure titles and descriptions maintain optimal lengths.
- **Export Engine**: Generate HTML `<meta>` tags instantly and copy them with a single click.
- **Modern UI/UX**: Sleek, enterprise-grade dark mode design featuring cyan accents, glassmorphism, and responsive layouts. Theme toggle support is included.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your local machine:
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- npm (comes with Node.js) or yarn / pnpm

## 🚀 Getting Started

Follow these detailed instructions to set up and run the project locally for development.

### 1. Clone the repository

```bash
# Clone the repository to your local machine
git clone <your-repo-url>

# Navigate into the project directory
cd "Product Studio"
```

### 2. Install Dependencies

Run the following command to install all the required packages defined in `package.json`:

```bash
npm install
```
*(If you prefer to use yarn or pnpm, run `yarn install` or `pnpm install` respectively.)*

### 3. Start the Development Server

To run the app in development mode with Hot Module Replacement (HMR):

```bash
npm run dev
```

Once the server compiles the application, it will output a local address (usually `http://localhost:5173/`). Open this URL in your browser to view and interact with the application. The page will reload automatically as you make edits to the source code.

## 📦 Available Scripts

In the project directory, you can run the following node scripts:

| Script | Description |
|--------|-------------|
| `npm run dev` | Starts the local Vite development server with HMR. |
| `npm run build` | Compiles TypeScript and creates an optimized production build in the `dist/` directory. |
| `npm run lint` | Runs ESLint to check for code quality and styling errors across all `.ts` and `.tsx` files. |
| `npm run preview` | Boots up a local web server to serve the production build created by `npm run build`. Useful for testing the final build locally before deployment. |

## 📂 Project Structure

A quick overview of the essential files and directories in the application:

```text
Product Studio/
├── public/                 # Static assets that bypass the compilation process
├── src/                    # Source code map
│   ├── components/         # Reusable UI React components (Sidebar, SocialCard, KeywordInput, etc.)
│   ├── App.tsx             # The root application component containing layout and state logic
│   ├── index.css           # Global stylesheet containing core design system elements and Tailwind mappings
│   ├── main.tsx            # Application entry point anchoring React to the DOM
│   └── vite-env.d.ts       # Type definitions for Vite
├── .gitignore              # Files ignored by git
├── eslint.config.js        # ESLint configuration
├── index.html              # Core HTML template serving the app bundle
├── package.json            # Project identifiers, scripts, and dependencies
├── tsconfig.json           # TypeScript compilation config
└── vite.config.ts          # Vite configuration options
```