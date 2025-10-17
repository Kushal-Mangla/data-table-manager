'use client';

import React, { useRef, useState } from 'react';
import { Button, Alert, Snackbar, Box } from '@mui/material';
import { Upload } from '@mui/icons-material';
import Papa from 'papaparse';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setRows, addColumn } from '@/store/tableSlice';
import { TableRow, Column } from '@/types/table';

const CSVImport: React.FC = () => {
  const dispatch = useAppDispatch();
  const columns = useAppSelector((state) => state.table.columns);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.csv')) {
      setError('Please upload a valid CSV file');
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          if (results.errors.length > 0) {
            setError(`CSV parsing error: ${results.errors[0].message}`);
            return;
          }

          const data = results.data as any[];
          
          if (data.length === 0) {
            setError('CSV file is empty');
            return;
          }

          // Get headers from CSV
          const csvHeaders = Object.keys(data[0]);
          
          // Check for new columns and add them
          const existingColumnIds = columns.map(col => col.id);
          csvHeaders.forEach(header => {
            const columnId = header.toLowerCase().replace(/\s+/g, '_');
            if (!existingColumnIds.includes(columnId)) {
              const newColumn: Column = {
                id: columnId,
                label: header,
                visible: true,
                type: 'string',
              };
              dispatch(addColumn(newColumn));
            }
          });

          // Transform data to TableRow format
          const rows: TableRow[] = data.map((row, index) => {
            const transformedRow: TableRow = {
              id: `imported-${Date.now()}-${index}`,
              name: '',
              email: '',
              age: 0,
              role: '',
            };

            csvHeaders.forEach(header => {
              const columnId = header.toLowerCase().replace(/\s+/g, '_');
              const value = row[header];
              
              // Try to convert to number if it looks like a number
              if (columnId === 'age' || !isNaN(Number(value))) {
                transformedRow[columnId] = Number(value) || value;
              } else {
                transformedRow[columnId] = value || '';
              }
            });

            return transformedRow;
          });

          dispatch(setRows(rows));
          setSuccess(true);
          
          // Reset file input
          if (fileInputRef.current) {
            fileInputRef.current.value = '';
          }
        } catch (err) {
          setError('Error processing CSV file');
        }
      },
      error: (error) => {
        setError(`CSV parsing error: ${error.message}`);
      },
    });
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Box>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept=".csv"
        style={{ display: 'none' }}
      />
      <Button
        variant="outlined"
        startIcon={<Upload />}
        onClick={handleButtonClick}
      >
        Import CSV
      </Button>

      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={() => setError(null)}
      >
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      </Snackbar>

      <Snackbar
        open={success}
        autoHideDuration={3000}
        onClose={() => setSuccess(false)}
      >
        <Alert severity="success" onClose={() => setSuccess(false)}>
          CSV imported successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default CSVImport;
