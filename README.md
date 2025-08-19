# SmartClaims360 Frontend

A modern React frontend for the SmartClaims360 insurance claims processing system.

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling and dev server
- **TailwindCSS** + **shadcn/ui** for styling and components
- **React Router** for client-side routing
- **Recharts** for data visualization
- **pnpm** as package manager

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm (or npm as fallback)
- Backend API running on http://localhost:8081

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The frontend will be available at http://localhost:5173

### Running with Backend

1. **Start the backend server:**
   ```bash
   cd ../smartclaims360
   ./gradlew bootRun
   ```
   Backend will be available at http://localhost:8081

2. **Start the frontend:**
   ```bash
   pnpm dev
   ```
   Frontend will be available at http://localhost:5173

3. **Access the application:**
   - Frontend UI: http://localhost:5173
   - Backend API: http://localhost:8081
   - Swagger UI: http://localhost:8081/swagger-ui.html

## API Integration

The frontend integrates with the backend REST API using a type-safe client generated from the OpenAPI specification.

### Example API Usage

```bash
# Create a new claim
curl -X POST http://localhost:8081/claims \
  -H "Content-Type: application/json" \
  -d '{
    "claimantName": "John Doe",
    "claimAmount": 5000,
    "claimType": "AUTO"
  }'

# Get all claims
curl http://localhost:8081/claims

# Get claim by ID
curl http://localhost:8081/claims/{claimId}
```

## Features

### Pages

- **Dashboard** (`/dashboard`) - Overview with metrics and charts
  - Claims by status (pie chart)
  - Claims by type (bar chart)
  - Key metrics: total claims, total amount, avg turnaround time, high risk claims

- **Claims List** (`/claims`) - Table view of all claims
  - Search by claimant name or ID
  - Filter by status (NEW, PROCESSING, APPROVED, REJECTED)
  - Filter by type (AUTO, HEALTH, PROPERTY, LIFE)
  - Pagination support

- **New Claim** (`/claims/new`) - Form to create new claims
  - Client-side validation
  - Success/error toast notifications
  - Automatic navigation to claim details after creation

- **Claim Details** (`/claims/:id`) - Detailed view of individual claims
  - Claimant information
  - Financial details
  - Timeline and status
  - Fraud analysis (when available)
  - Action buttons for status updates

### UI/UX Features

- Responsive design with mobile support
- Loading states and error handling
- Toast notifications for user feedback
- Consistent styling with shadcn/ui components
- Accessible navigation and forms

## Development

### Available Scripts

```bash
# Development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Run tests
pnpm test

# Run Playwright tests
pnpm exec playwright test

# Type checking
pnpm type-check

# Linting
pnpm lint
```

### Environment Variables

Copy `env.example` to `.env` and configure:

```bash
# Backend API base URL
VITE_API_BASE=http://localhost:8081
```

### Project Structure

```
src/
├── api/                 # API client and types
│   ├── client.ts       # API wrapper with error handling
│   └── generated/      # Generated types from OpenAPI spec
├── components/         # Reusable UI components
│   ├── ui/            # shadcn/ui components
│   └── layout/        # Layout components
├── pages/             # Page components
│   ├── Dashboard.tsx
│   ├── ClaimsList.tsx
│   ├── NewClaim.tsx
│   └── ClaimDetail.tsx
├── lib/               # Utility functions
└── App.tsx           # Main app with routing
```

## Testing

The project includes Playwright end-to-end tests that verify:

- Creating a new claim through the UI
- Verifying claims appear in the list
- Navigation between pages
- Form validation and error handling

```bash
# Run all tests
pnpm test

# Run Playwright tests with UI
pnpm exec playwright test --ui

# Generate test report
pnpm exec playwright show-report
```

## Deployment

### Build for Production

```bash
pnpm build
```

The built files will be in the `dist/` directory.

### CI/CD

GitHub Actions workflow (`.github/workflows/ci-web.yml`) automatically:

- Installs dependencies
- Runs build process
- Executes tests
- Runs Playwright smoke tests

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests locally
4. Submit a pull request

## License

This project is part of the SmartClaims360 system.
