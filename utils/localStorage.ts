import { Column, TableRow } from '@/types/table';

const STORAGE_KEYS = {
  COLUMNS: 'table-columns',
  ROWS: 'table-rows',
  THEME: 'theme',
};

export const saveColumnsToLocalStorage = (columns: Column[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.COLUMNS, JSON.stringify(columns));
  } catch (error) {
    console.error('Error saving columns to localStorage:', error);
  }
};

export const loadColumnsFromLocalStorage = (): Column[] | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.COLUMNS);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('Error loading columns from localStorage:', error);
    return null;
  }
};

export const saveRowsToLocalStorage = (rows: TableRow[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.ROWS, JSON.stringify(rows));
  } catch (error) {
    console.error('Error saving rows to localStorage:', error);
  }
};

export const loadRowsFromLocalStorage = (): TableRow[] | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.ROWS);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('Error loading rows from localStorage:', error);
    return null;
  }
};

export const saveThemeToLocalStorage = (theme: 'light' | 'dark') => {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (error) {
    console.error('Error saving theme to localStorage:', error);
  }
};

export const loadThemeFromLocalStorage = (): 'light' | 'dark' | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    return saved as 'light' | 'dark' | null;
  } catch (error) {
    console.error('Error loading theme from localStorage:', error);
    return null;
  }
};
