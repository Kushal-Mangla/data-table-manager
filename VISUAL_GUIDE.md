# 📸 Visual Feature Guide

## 🎨 Application Overview

### Main Interface
```
┌─────────────────────────────────────────────────────────────────┐
│  Dynamic Data Table Manager              [Sun/Moon Icon]        │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  [Manage Columns] [Import CSV] [Export CSV]                      │
│                                                                   │
│  [🔍 Search all fields...]                                       │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ Name ▼  │ Email ▼  │ Age ▼  │ Role ▼  │ Actions       │  │
│  ├──────────┼──────────┼────────┼─────────┼──────────────┤  │
│  │ John Doe │ john@... │   28   │ Dev     │ [Edit] [Del] │  │
│  │ Jane S.  │ jane@... │   32   │ Design  │ [Edit] [Del] │  │
│  │ Bob J.   │ bob@...  │   45   │ Manager │ [Edit] [Del] │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                   │
│  Rows per page: [10 ▼]              1-3 of 5    [< >]           │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## 🎯 Feature Screenshots (Text Representation)

### 1. Search in Action
```
┌─────────────────────────────────────────┐
│ [🔍 john................................] │ ← Type to search
└─────────────────────────────────────────┘

Results filtered:
┌───────────────────────────────────────┐
│ John Doe    │ john@...  │ 28 │ Dev   │ ← Matches "john"
│ Bob Johnson │ bob@...   │ 45 │ Mgr   │ ← Matches "johnson"
└───────────────────────────────────────┘
```

### 2. Column Sorting
```
Before (Click "Age" header):
┌──────────────┬────────┐
│ Name         │ Age ▼  │
├──────────────┼────────┤
│ John Doe     │   28   │
│ Jane Smith   │   32   │
│ Bob Johnson  │   45   │
└──────────────┴────────┘

After (ASC):
┌──────────────┬────────┐
│ Name         │ Age ▲  │
├──────────────┼────────┤
│ John Doe     │   28   │ ← Youngest
│ Jane Smith   │   32   │
│ Bob Johnson  │   45   │ ← Oldest
└──────────────┴────────┘
```

### 3. Manage Columns Modal
```
┌─────────────────────────────────────────┐
│  Manage Columns                    [X]  │
├─────────────────────────────────────────┤
│                                         │
│  Add New Column                         │
│  ┌────────────────┐  ┌────────┐  [Add] │
│  │ Department     │  │String▼│        │
│  └────────────────┘  └────────┘        │
│  ────────────────────────────────────   │
│                                         │
│  Column Visibility                      │
│  ☑ Name                                 │
│  ☑ Email                                │
│  ☑ Age                                  │
│  ☑ Role                                 │
│  ☐ Department  ← Can toggle             │
│  ☐ Location                             │
│                                         │
│                        [Close]          │
└─────────────────────────────────────────┘
```

### 4. Inline Editing Mode
```
Before (Normal view):
┌────────────────────────────────────────┐
│ John Doe │ john@... │ 28 │ Dev │ [≡]  │ ← Double-click anywhere
└────────────────────────────────────────┘

After (Edit mode):
┌────────────────────────────────────────────────────┐
│ [John Doe] [john@ex...] [28] [Dev] [✓] [✕]       │
│  ↑ Input    ↑ Input    ↑ #  ↑ Input ↑Save ↑Cancel│
└────────────────────────────────────────────────────┘
```

### 5. Delete Confirmation
```
┌─────────────────────────────────────┐
│  Confirm Delete                [X] │
├─────────────────────────────────────┤
│                                     │
│  Are you sure you want to delete    │
│  this item? This action cannot be   │
│  undone.                            │
│                                     │
│         [Cancel]  [Delete]          │
│                      ↑ Red          │
└─────────────────────────────────────┘
```

### 6. CSV Import Flow
```
Step 1: Click Import
┌──────────────────┐
│ [Import CSV]     │ ← Click
└──────────────────┘

Step 2: Select File
┌─────────────────────────────────┐
│ Choose File:                    │
│ ┌─────────────────────────────┐ │
│ │ sample-data.csv             │ │ ← Select
│ └─────────────────────────────┘ │
│           [Open]                │
└─────────────────────────────────┘

Step 3: Success
┌─────────────────────────────────┐
│ ✓ CSV imported successfully!    │ ← Toast notification
└─────────────────────────────────┘
```

### 7. CSV Export Result
```
Click Export:
┌──────────────────┐
│ [Export CSV]     │ ← Click
└──────────────────┘

Downloaded File:
📄 table-data-2025-10-18.csv
┌─────────────────────────────────┐
│ Name,Email,Age,Role             │
│ John Doe,john@...,28,Developer  │ ← Only visible columns
│ Jane Smith,jane@...,32,Designer │
│ ...                             │
└─────────────────────────────────┘
```

### 8. Theme Toggle
```
Light Mode:
┌──────────────────────────────────┐
│ Dynamic Data Table Manager  [🌙] │ ← Light background
└──────────────────────────────────┘

Click Moon Icon ↓

Dark Mode:
┌──────────────────────────────────┐
│ Dynamic Data Table Manager  [☀️] │ ← Dark background
└──────────────────────────────────┘
```

### 9. Pagination Controls
```
┌─────────────────────────────────────────────┐
│ Rows per page: [10 ▼]  1-10 of 50   [< >] │
│                 ↑        ↑    ↑      ↑  ↑  │
│              Select   Range Total  Prev Next│
└─────────────────────────────────────────────┘

Options:
┌─────┐
│  5  │
│ 10  │ ← Selected
│ 25  │
│ 50  │
└─────┘
```

### 10. Responsive Mobile View
```
Desktop:
┌──────────────────────────────────────────┐
│ [Manage] [Import] [Export]  [Theme]      │ ← Horizontal
└──────────────────────────────────────────┘

Mobile:
┌──────────────────┐
│ [Manage Columns] │ ↓
│ [Import CSV]     │ ↓ Vertical stack
│ [Export CSV]     │ ↓
│      [Theme]     │
└──────────────────┘
```

## 🎨 Color Scheme

### Light Mode
```
Background:  White (#FFFFFF)
Text:        Dark Gray (#212121)
Primary:     Blue (#1976d2)
Secondary:   Pink (#dc004e)
Border:      Light Gray (#e0e0e0)
```

### Dark Mode
```
Background:  Dark Gray (#121212)
Text:        White (#FFFFFF)
Primary:     Light Blue (#90caf9)
Secondary:   Pink (#f48fb1)
Border:      Dark Gray (#424242)
```

## 📐 Layout Breakpoints

```
Mobile:    < 600px   → Stack vertically, full width
Tablet:    600-960px → 2-column layout
Desktop:   > 960px   → Full table, horizontal controls
```

## 🎭 Component Hierarchy

```
App
├── AppBar (Theme Toggle)
├── Container
│   ├── Action Buttons
│   │   ├── Manage Columns Button
│   │   ├── Import CSV Button
│   │   └── Export CSV Button
│   │
│   ├── Search Bar
│   │
│   ├── Data Table
│   │   ├── Table Header (Sortable)
│   │   ├── Table Body (Editable Rows)
│   │   └── Pagination
│   │
│   ├── Manage Columns Modal
│   └── Delete Confirmation Dialog
│
└── Providers
    ├── Redux Provider
    └── Theme Provider
```

## 🎬 User Flow Diagrams

### Import Data Flow
```
[User] → [Click Import] → [Select File] → [Parse CSV]
                                              ↓
                                    [Create Columns if needed]
                                              ↓
                                    [Import Rows to Redux]
                                              ↓
                                    [Update Table Display]
                                              ↓
                                    [Save to LocalStorage]
```

### Edit Data Flow
```
[Double-click Row] → [Enter Edit Mode] → [Modify Fields]
                                              ↓
                                    [Press Enter or Click ✓]
                                              ↓
                                    [Validate Input]
                                              ↓
                                    [Update Redux State]
                                              ↓
                                    [Save to LocalStorage]
```

### Search Flow
```
[Type in Search] → [Filter Rows] → [Update Display]
                        ↓
                   [Reset to Page 1]
```

## 📊 Data State Diagram

```
Redux Store
├── tableSlice
│   ├── rows[]           ← Table data
│   ├── columns[]        ← Column config
│   ├── searchQuery      ← Search text
│   ├── sortColumn       ← Sort by
│   ├── sortDirection    ← ASC/DESC
│   ├── page             ← Current page
│   ├── rowsPerPage      ← Page size
│   └── editingRowId     ← Editing state
│
└── themeSlice
    └── mode             ← light/dark
        ↓
    LocalStorage
    ├── table-columns    ← Persisted columns
    ├── table-rows       ← Persisted data
    └── theme            ← Persisted theme
```

## 🎯 Interaction States

### Table Row States
```
Normal:   [Row]              ← Hover effect
Hover:    [Row]              ← Highlighted
Editing:  [Input Fields]     ← Editable
Selected: [Row]              ← (Future: multi-select)
```

### Button States
```
Default:  [Button]           ← Normal
Hover:    [Button]           ← Highlighted
Active:   [Button]           ← Pressed
Disabled: [Button]           ← (When no data)
```

## 🎨 Icon Legend

```
🔍  Search
⚙️  Settings (Manage Columns)
📤  Upload (Import)
📥  Download (Export)
✏️  Edit
🗑️  Delete
☀️  Light Mode
🌙  Dark Mode
▲  Sort Ascending
▼  Sort Descending
✓  Save/Confirm
✕  Cancel/Close
```

## 📱 Touch Targets (Mobile)

```
Minimum size: 44x44px
Spacing: 8px between elements
Buttons: Full width on mobile
Icons: 24x24px with 10px padding
```

## ✨ Animation Effects

```
Theme Toggle:    0.3s ease-in-out
Modal Open:      0.2s slide-in
Row Hover:       0.15s background change
Button Hover:    0.2s color transition
Toast Notify:    0.3s slide-in from top
```

---

**This visual guide helps you understand the UI/UX design! 🎨**
