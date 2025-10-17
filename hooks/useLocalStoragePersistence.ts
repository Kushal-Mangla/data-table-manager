'use client';

import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setColumns, setRows } from '@/store/tableSlice';
import { setTheme } from '@/store/themeSlice';
import {
  saveColumnsToLocalStorage,
  loadColumnsFromLocalStorage,
  saveRowsToLocalStorage,
  loadRowsFromLocalStorage,
  loadThemeFromLocalStorage,
} from '@/utils/localStorage';

export const useLocalStoragePersistence = () => {
  const dispatch = useAppDispatch();
  const { columns, rows } = useAppSelector((state) => state.table);
  const { mode } = useAppSelector((state) => state.theme);

  // Load from localStorage on mount
  useEffect(() => {
    const savedColumns = loadColumnsFromLocalStorage();
    const savedRows = loadRowsFromLocalStorage();
    const savedTheme = loadThemeFromLocalStorage();

    if (savedColumns) {
      dispatch(setColumns(savedColumns));
    }
    if (savedRows) {
      dispatch(setRows(savedRows));
    }
    if (savedTheme) {
      dispatch(setTheme(savedTheme));
    }
  }, [dispatch]);

  // Save to localStorage when data changes
  useEffect(() => {
    saveColumnsToLocalStorage(columns);
  }, [columns]);

  useEffect(() => {
    saveRowsToLocalStorage(rows);
  }, [rows]);

  useEffect(() => {
    localStorage.setItem('theme', mode);
  }, [mode]);
};
