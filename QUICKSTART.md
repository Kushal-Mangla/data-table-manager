# 🚀 Quick Start Guide

## Installation & Setup

### 1. Open the Project
The project is already set up at `/home/kushal/Desktop/IS/data-table-manager`

### 2. Development Server is Running
- **URL:** http://localhost:3000
- **Network:** http://10.1.129.166:3000
- The server is already running in the background

### 3. Open in Browser
Simply open http://localhost:3000 in your browser to see the application.

## 🎯 First Steps

### Test the Basic Features

1. **View the Table**
   - You'll see a table with 5 sample rows
   - Columns: Name, Email, Age, Role

2. **Try Sorting**
   - Click on any column header (Name, Email, Age, Role)
   - Click again to reverse sort direction
   - Notice the arrow indicators

3. **Test Search**
   - Type in the search bar (e.g., "John")
   - See results filter in real-time
   - Try searching by email, age, or role

4. **Test Pagination**
   - Change "Rows per page" dropdown
   - Navigate using the pagination controls

### Test Advanced Features

5. **Manage Columns**
   - Click "Manage Columns" button
   - **Add a new column:**
     - Type "Department" in the field
     - Select "String" type
     - Click "Add"
   - **Toggle visibility:**
     - Uncheck "Email" to hide it
     - Check it again to show it
   - Close the modal and see changes

6. **Import CSV**
   - Click "Import CSV" button
   - Select the file: `public/sample-data.csv`
   - See 10 rows imported with Department and Location columns

7. **Export CSV**
   - Hide some columns (e.g., Email)
   - Click "Export CSV"
   - Download the file and verify only visible columns are exported

8. **Inline Editing**
   - Double-click any row
   - Edit the values (try changing the age)
   - Press Enter to save or Escape to cancel
   - OR click the Edit icon and use ✓/✕ buttons

9. **Delete Row**
   - Click the Delete icon
   - Confirm in the dialog
   - Row is removed

10. **Toggle Theme**
    - Click the sun/moon icon in top-right
    - See the theme change
    - Refresh the page - theme persists!

## 📊 Sample Data

### Pre-loaded Data (5 rows)
- John Doe, jane@example.com, 28, Developer
- Jane Smith, jane@example.com, 32, Designer
- Bob Johnson, bob@example.com, 45, Manager
- Alice Brown, alice@example.com, 26, Developer
- Charlie Wilson, charlie@example.com, 35, Analyst

### CSV Import File
Location: `public/sample-data.csv`
Contains: 10 rows with Department and Location columns

## 🔧 Development Commands

```bash
# Navigate to project
cd /home/kushal/Desktop/IS/data-table-manager

# Start dev server (already running)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📱 Testing on Mobile

1. Open http://10.1.129.166:3000 on your phone
2. Test responsive design
3. Try all features with touch controls

## 🐛 Troubleshooting

### If the server isn't running:
```bash
cd /home/kushal/Desktop/IS/data-table-manager
npm run dev
```

### Clear localStorage (reset all data):
Open browser console and run:
```javascript
localStorage.clear();
location.reload();
```

### Check for errors:
Open browser DevTools (F12) and check Console tab

## 🎨 Customization

### Add More Initial Data
Edit: `store/tableSlice.ts`
```typescript
const initialRows: TableRow[] = [
  // Add your rows here
];
```

### Change Default Columns
Edit: `store/tableSlice.ts`
```typescript
const initialColumns: Column[] = [
  // Add your columns here
];
```

### Customize Theme Colors
Edit: `components/AppThemeProvider.tsx`
```typescript
primary: {
  main: '#your-color',
},
```

## 📚 File Structure

```
data-table-manager/
├── app/
│   ├── layout.tsx          # App layout with providers
│   └── page.tsx            # Main page
├── components/             # All React components
├── store/                  # Redux state management
├── types/                  # TypeScript types
├── utils/                  # Utility functions
├── hooks/                  # Custom React hooks
└── public/
    └── sample-data.csv     # Sample CSV for testing
```

## ✅ Feature Checklist

Use this to test all features:

### Core Features
- [ ] Table displays with default columns
- [ ] Column sorting (ASC/DESC)
- [ ] Global search works
- [ ] Pagination works (change page size)
- [ ] Add new column via modal
- [ ] Toggle column visibility
- [ ] Import CSV file
- [ ] Export CSV file

### Bonus Features
- [ ] Inline editing (double-click row)
- [ ] Edit button works
- [ ] Delete with confirmation
- [ ] Theme toggle (light/dark)
- [ ] LocalStorage persistence (refresh page)
- [ ] Responsive design (resize browser)

## 🎉 You're Ready!

The application is fully functional and ready to use. All features are implemented and working.

**Next Steps:**
1. Open http://localhost:3000
2. Follow the "First Steps" guide above
3. Explore all features
4. Check the README.md for detailed documentation

Happy testing! 🚀
