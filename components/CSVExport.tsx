'use client';

import React from 'react';
import { Button } from '@mui/material';
import { Download } from '@mui/icons-material';
import { saveAs } from 'file-saver';
import { useAppSelector } from '@/store/hooks';

const CSVExport: React.FC = () => {
  const { rows, columns } = useAppSelector((state) => state.table);

  const handleExport = () => {
    const visibleColumns = columns.filter((col) => col.visible);

    // Create CSV header
    const header = visibleColumns.map((col) => col.label).join(',');

    // Create CSV rows
    const csvRows = rows.map((row) => {
      return visibleColumns
        .map((col) => {
          const value = row[col.id];
          // Escape values that contain commas or quotes
          if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
            return `"${value.replace(/"/g, '""')}"`;
          }
          return value ?? '';
        })
        .join(',');
    });

    // Combine header and rows
    const csvContent = [header, ...csvRows].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const fileName = `table-data-${new Date().toISOString().split('T')[0]}.csv`;
    saveAs(blob, fileName);
  };

  return (
    <Button variant="outlined" startIcon={<Download />} onClick={handleExport}>
      Export CSV
    </Button>
  );
};

export default CSVExport;
