# Hospital Management System

A comprehensive, frontend-only Hospital Management System built with React, TypeScript, and Vite. This application provides all essential modules for managing hospital operations, including patient management, medical records, pharmacy inventory, and billing.

## Features

- **Dashboard**: Overview of key metrics, recent activities, and system status
- **Patient Management**: Register new patients, view patient lists, and manage detailed patient information
- **Medical Records**: Add and view medical records linked to patients
- **Pharmacy Management**: Manage medicine inventory with low-stock alerts and expiry tracking
- **Billing & Payments**: Create bills, record payments, and track financial transactions

## Technology Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Plain CSS (hospital-appropriate, high-contrast design)
- **Data Storage**: Browser LocalStorage (no backend required)
- **Libraries**: date-fns for date handling, uuid for ID generation

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd hospital-management-system
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## Build for Production

To build the application for production:
```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Dashboard**: View overview statistics and recent activities
2. **Patients**: Register new patients, search/filter patient lists, view detailed patient information
3. **Records**: Add medical records for patients, view history
4. **Pharmacy**: Add/update medicines, monitor inventory levels and expiry dates
5. **Billing**: Create bills for patients, record payments, view financial history

All data is persisted locally in the browser's LocalStorage, so information remains available across sessions.

## Key Design Principles

- Hospital-grade UI: Calm colors, high contrast, readable typography
- Intuitive navigation for non-technical hospital staff
- Responsive design for desktop and tablet use
- Comprehensive form validation
- Real-time updates and immediate feedback

## Data Persistence

The application uses browser LocalStorage for data persistence. No backend or database is required. All data including patients, records, medicines, bills, and activities are stored locally.

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- LocalStorage support required

## Contributing

1. Ensure all new code follows TypeScript best practices
2. Maintain the hospital-appropriate UI design
3. Add proper form validation for all inputs
4. Test functionality across different browsers
5. Ensure data persistence works correctly