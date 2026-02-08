# Quickstart: Physical AI Book Development

## 1. Environment Preparation

### Prerequisites
- **Node.js**: v18.0.0 or higher (`node -v`)
- **npm**: v9.0.0 or higher
- **Git**: v2.40 or higher
- **IDE**: VS Code (Recommended)
  - *Extensions*: "ESLint", "Prettier", "Markdown All in One"

### Repository Setup
```bash
# Clone the repository
git clone https://github.com/org/physical-ai-book.git
cd physical-ai-book

# Install dependencies
npm ci
```

## 2. Development Workflow

### Local Development
Start the local development server. This tracks changes in `/docs` and reloads automatically.
```bash
npm start
```
*Access at: http://localhost:3000*

### Production Build (Test)
Simulate the production build locally to catch broken links or SSR errors.
```bash
npm run build
npm run serve
```

## 3. Configuration Details

### `docusaurus.config.js` Key Settings
- **`url`**: `https://physical-ai.com` (Production URL)
- **`baseUrl`**: `/`
- **`onBrokenLinks`**: `'throw'` (Strict enforcement)
- **`onBrokenMarkdownLinks`**: `'warn'`
- **`presets`**: `classic` (Docs, Blog disabled, Pages enabled)

## 4. Deployment

### GitHub Actions Pipeline
The project is configured to deploy automatically on push to `main`.

**Workflow File**: `.github/workflows/deploy.yml`

**Steps**:
1. **Checkout**: Fetch code.
2. **Setup Node**: Install Node.js 18.
3. **Install**: `npm ci`
4. **Build**: `npm run build`
5. **Deploy**: Push `build/` folder to `gh-pages` branch.
