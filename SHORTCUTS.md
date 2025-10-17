# ⌨️ Keyboard Shortcuts & Tips

## Inline Editing Shortcuts

| Action | Shortcut |
|--------|----------|
| Enter edit mode | Double-click row |
| Save changes | `Enter` |
| Cancel changes | `Escape` |
| Move to next field | `Tab` |

## Search & Navigation

| Action | Shortcut |
|--------|----------|
| Focus search | Click search bar |
| Clear search | Clear input |
| Next page | Click pagination arrow |
| Change rows per page | Use dropdown |

## Column Management

| Action | Shortcut |
|--------|----------|
| Open modal | Click "Manage Columns" |
| Add column | Type name + `Enter` |
| Toggle visibility | Click checkbox |
| Close modal | Click "Close" or outside |

## Import/Export

| Action | Shortcut |
|--------|----------|
| Import CSV | Click "Import CSV" |
| Export CSV | Click "Export CSV" |
| Quick upload | Drag & drop CSV (planned) |

## Theme Toggle

| Action | Shortcut |
|--------|----------|
| Toggle theme | Click sun/moon icon |
| Preference saved | Automatic |

## Browser DevTools Tips

### Check LocalStorage
1. Open DevTools (`F12` or `Cmd+Option+I`)
2. Go to Application tab
3. Expand Local Storage
4. Click on your domain
5. See saved data:
   - `table-columns` - Column preferences
   - `table-rows` - Table data
   - `theme` - Theme preference

### Clear All Data
```javascript
// Run in browser console
localStorage.clear();
location.reload();
```

### Check Redux State
```javascript
// Run in browser console (with Redux DevTools)
window.__REDUX_DEVTOOLS_EXTENSION__
```

## Pro Tips 🎯

### Sorting
- Click column header once for ASC
- Click again for DESC
- Visual arrow shows direction

### Search
- Search is case-insensitive
- Searches ALL visible fields
- Updates in real-time
- Pagination resets on search

### Editing
- Double-click anywhere on row
- Edit multiple fields at once
- Save all with Enter
- Cancel all with Escape

### CSV Import
- Auto-detects column types
- Creates new columns automatically
- Shows error messages for invalid files
- Maintains existing data structure

### CSV Export
- Only exports visible columns
- Filename includes current date
- Handles special characters correctly
- Compatible with Excel/Google Sheets

### Column Management
- Add columns on the fly
- Choose String or Number type
- Toggle visibility without deleting
- Changes persist automatically

### Theme
- Toggle for light/dark mode
- Smooth transitions
- Saves preference
- Restores on page reload

### Pagination
- Choose 5, 10, 25, or 50 rows
- Works with search results
- Shows total count
- Page numbers update automatically

## Accessibility Features ♿

### Keyboard Navigation
- Tab through interactive elements
- Enter to activate buttons
- Escape to close modals
- Arrow keys in table (native)

### Screen Readers
- Semantic HTML structure
- ARIA labels on icons
- Table headers properly marked
- Form labels associated

### Visual
- High contrast mode supported
- Theme toggle for preference
- Clear focus indicators
- Readable font sizes

## Mobile Gestures 📱

### Touch Actions
- Tap to select
- Double-tap to edit
- Swipe to scroll table
- Pinch to zoom (browser default)

### Mobile-Specific UI
- Larger touch targets
- Stacked buttons
- Responsive modals
- Horizontal scroll for wide tables

## Common Workflows

### Import New Data
1. Click "Import CSV"
2. Select file
3. Verify import
4. Edit if needed

### Customize View
1. Click "Manage Columns"
2. Add custom columns
3. Toggle visibility
4. Close modal

### Edit Multiple Rows
1. Double-click first row
2. Make changes
3. Press Enter
4. Repeat for next row

### Export Filtered Data
1. Search for specific data
2. Hide unwanted columns
3. Click "Export CSV"
4. Download file

### Share Configuration
1. Set up columns and visibility
2. Export as CSV
3. Share CSV file
4. Others can import

## Browser-Specific Tips

### Chrome/Edge
- `F12` - Open DevTools
- `Cmd/Ctrl + Shift + P` - Command palette
- Works best for debugging

### Firefox
- `F12` - Open DevTools
- Excellent Redux DevTools
- Good for testing

### Safari
- `Cmd + Option + I` - Open DevTools
- Enable Develop menu first
- Great for Mac testing

## Performance Tips

### For Large Datasets
- Use pagination (lower rows per page)
- Clear search when not needed
- Export in chunks if needed
- Consider hiding unused columns

### For Smooth Experience
- Keep browser updated
- Clear cache periodically
- Use latest browser version
- Disable unnecessary extensions

## Troubleshooting

### Data Not Saving?
1. Check browser allows localStorage
2. Not in incognito/private mode
3. Clear and reimport if corrupted

### Search Not Working?
1. Clear search and try again
2. Check for special characters
3. Reload page if needed

### Import Failed?
1. Verify CSV format
2. Check file encoding (UTF-8)
3. Look at error message
4. Try sample CSV first

### Theme Not Changing?
1. Check localStorage enabled
2. Try toggling twice
3. Reload page

## Hidden Features 🎁

### Quick Column Add
- Press Enter after typing column name
- No need to click Add button

### Quick Save/Cancel
- Enter to save inline edit
- Escape to cancel
- No need for buttons

### Bulk Hide Columns
- Uncheck multiple in modal
- Changes apply immediately
- Re-enable anytime

### Smart Type Detection
- CSV import auto-detects numbers
- Age field validates numbers
- Type conversion automatic

## Power User Tips 💪

1. **Customize Initial Data**
   - Edit `store/tableSlice.ts`
   - Add default rows
   - Set default columns

2. **Create Custom Themes**
   - Edit `components/AppThemeProvider.tsx`
   - Change primary/secondary colors
   - Add more color schemes

3. **Extend Column Types**
   - Add more types in `types/table.ts`
   - Update validation logic
   - Create custom renderers

4. **Add Keyboard Shortcuts**
   - Extend components
   - Add keyboard event listeners
   - Create custom shortcuts

## Cheat Sheet Summary

```
EDITING:
  Double-click → Edit row
  Enter       → Save
  Escape      → Cancel

COLUMNS:
  Manage Columns → Add/Hide
  Enter          → Quick add
  Checkbox       → Toggle

IMPORT/EXPORT:
  Import CSV → Upload data
  Export CSV → Download data

THEME:
  Sun/Moon   → Toggle theme
  Auto-save  → Persists

SEARCH:
  Type       → Filter
  Clear      → Show all
```

---

**Master these shortcuts to become a power user! 🚀**
