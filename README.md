# 📊 Dynamic Data Table Manager

A powerful and feature-rich data table management application built with Next.js 14, Redux Toolkit, and Material UI.

## ✨ Features

### Core Features
- ✅ **Table View** - Display data with sorting, pagination, and search
- ✅ **Column Sorting** - Click column headers to sort ASC/DESC
- ✅ **Global Search** - Search across all fields in real-time
- ✅ **Pagination** - Client-side pagination (5, 10, 25, 50 rows per page)
- ✅ **Dynamic Columns** - Add/remove custom fields like Department, Location
- ✅ **Column Visibility** - Show/hide columns using checkboxes
- ✅ **CSV Import** - Upload and parse CSV files with error handling
- ✅ **CSV Export** - Export current table view with visible columns only

### Bonus Features
- 🎯 **Inline Editing** - Double-click rows to edit fields inline
- 🎯 **Input Validation** - Age field validates for numbers only
- 🎯 **Row Actions** - Edit and Delete with confirmation dialog
- 🎯 **Theme Toggle** - Switch between Light/Dark mode
- 🎯 **Local Storage** - Persist column preferences and theme
- 🎯 **Responsive Design** - Works on mobile, tablet, and desktop

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd data-table-manager
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
data-table-manager/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   └── page.tsx             # Main page component
├── components/
│   ├── AppThemeProvider.tsx # MUI theme provider
│   ├── CSVExport.tsx        # CSV export functionality
│   ├── CSVImport.tsx        # CSV import with validation
│   ├── DataTable.tsx        # Main table component
│   ├── DeleteConfirmDialog.tsx # Delete confirmation
│   ├── ManageColumnsModal.tsx  # Column management
│   ├── ReduxProvider.tsx    # Redux store provider
│   ├── SearchBar.tsx        # Global search
│   ├── TableManager.tsx     # Main container
│   └── ThemeToggle.tsx      # Theme switcher
├── store/
│   ├── hooks.ts             # Typed Redux hooks
│   ├── store.ts             # Redux store config
│   ├── tableSlice.ts        # Table state management
│   └── themeSlice.ts        # Theme state management
├── types/
│   └── table.ts             # TypeScript interfaces
├── utils/
│   └── localStorage.ts      # LocalStorage utilities
├── hooks/
│   └── useLocalStoragePersistence.ts
└── public/
    └── sample-data.csv      # Sample CSV for testing
```

## 🎯 Usage Guide

### Searching Data
- Use the search bar at the top to filter data across all fields
- Search is case-insensitive and updates in real-time

### Sorting Data
- Click on any column header to sort
- Click again to toggle between ascending and descending

### Managing Columns
1. Click "Manage Columns" button
2. Add new columns by entering a name and selecting type
3. Toggle column visibility with checkboxes
4. Changes persist in localStorage

### Importing CSV
1. Click "Import CSV" button
2. Select a CSV file (or use `public/sample-data.csv`)
3. The app automatically:
   - Validates the file format
   - Creates new columns if needed
   - Imports all rows

### Exporting CSV
1. Click "Export CSV" button
2. File downloads with:
   - Only visible columns
   - Current date in filename

### Editing Data
**Inline Editing:**
- Double-click any row to enter edit mode
- Press Enter to save
- Press Escape to cancel

**Edit Button:**
- Click the edit icon in the Actions column
- Make changes and click ✓ to save
- Click ✕ to cancel

### Deleting Data
1. Click the delete icon in the Actions column
2. Confirm deletion in the dialog
3. Row is permanently removed

### Theme Toggle
- Click the sun/moon icon in the top-right
- Theme preference is saved to localStorage

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **State Management:** Redux Toolkit
- **UI Library:** Material UI (MUI) v5
- **CSV Parsing:** PapaParse
- **File Export:** FileSaver.js
- **Styling:** Tailwind CSS + MUI

## 📦 Key Dependencies

```json
{
  "@mui/material": "^6.x",
  "@mui/icons-material": "^6.x",
  "@reduxjs/toolkit": "^2.x",
  "react-redux": "^9.x",
  "papaparse": "^5.x",
  "file-saver": "^2.x",
  "next": "15.x",
  "react": "^18.x"
}
```

## 🎨 Features Breakdown

### State Management
- **Redux Toolkit** for centralized state
- **tableSlice** - manages rows, columns, search, sort, pagination
- **themeSlice** - manages light/dark theme
- Type-safe hooks with TypeScript

### Persistence
- Column preferences saved to localStorage
- Theme preference saved to localStorage
- Table data saved to localStorage
- Auto-restore on page reload

### Validation
- CSV format validation
- Number validation for age field
- Empty field checks
- Error notifications

## 🔧 Configuration

### Customize Default Columns
Edit `store/tableSlice.ts`:
```typescript
const initialColumns: Column[] = [
  { id: 'name', label: 'Name', visible: true, type: 'string' },
  // Add your columns here
];
```

### Customize Initial Data
Edit `store/tableSlice.ts`:
```typescript
const initialRows: TableRow[] = [
  // Add your data here
];
```

## 📱 Responsive Design

- Mobile-first approach
- Stacks buttons vertically on small screens
- Horizontal scrolling for large tables
- Touch-friendly controls

## 🚀 Build for Production

```bash
npm run build
npm start
```

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as a frontend interview task demonstrating modern React/Next.js development practices.

---

**Happy Coding! 🎉**
