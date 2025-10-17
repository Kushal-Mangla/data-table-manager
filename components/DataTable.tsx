'use client';

import React, { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Paper,
  IconButton,
  TextField,
  Tooltip,
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import {
  setSort,
  setPage,
  setRowsPerPage,
  deleteRow,
  updateRow,
  setEditingRowId,
} from '@/store/tableSlice';
import { TableRow as TableRowType } from '@/types/table';

interface DataTableProps {
  onDeleteRow: (id: string) => void;
}

const DataTable: React.FC<DataTableProps> = ({ onDeleteRow }) => {
  const dispatch = useAppDispatch();
  const {
    rows,
    columns,
    searchQuery,
    sortColumn,
    sortDirection,
    page,
    rowsPerPage,
    editingRowId,
  } = useAppSelector((state) => state.table);

  const [editedRow, setEditedRow] = useState<TableRowType | null>(null);

  const visibleColumns = columns.filter((col) => col.visible);

  // Filter rows based on search query
  const filteredRows = useMemo(() => {
    if (!searchQuery) return rows;

    return rows.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  }, [rows, searchQuery]);

  // Sort rows
  const sortedRows = useMemo(() => {
    if (!sortColumn) return filteredRows;

    return [...filteredRows].sort((a, b) => {
      const aValue = a[sortColumn];
      const bValue = b[sortColumn];

      if (aValue === undefined || bValue === undefined) return 0;

      let comparison = 0;
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        comparison = aValue - bValue;
      } else {
        comparison = String(aValue).localeCompare(String(bValue));
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [filteredRows, sortColumn, sortDirection]);

  // Paginate rows
  const paginatedRows = useMemo(() => {
    const startIndex = page * rowsPerPage;
    return sortedRows.slice(startIndex, startIndex + rowsPerPage);
  }, [sortedRows, page, rowsPerPage]);

  const handleSort = (columnId: string) => {
    const isAsc = sortColumn === columnId && sortDirection === 'asc';
    dispatch(setSort({ column: columnId, direction: isAsc ? 'desc' : 'asc' }));
  };

  const handleChangePage = (_event: unknown, newPage: number) => {
    dispatch(setPage(newPage));
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setRowsPerPage(parseInt(event.target.value, 10)));
  };

  const handleDoubleClick = (row: TableRowType) => {
    dispatch(setEditingRowId(row.id));
    setEditedRow({ ...row });
  };

  const handleEditChange = (field: string, value: string) => {
    if (editedRow) {
      setEditedRow({
        ...editedRow,
        [field]: field === 'age' ? parseInt(value) || 0 : value,
      });
    }
  };

  const handleSaveEdit = () => {
    if (editedRow) {
      dispatch(updateRow(editedRow));
      dispatch(setEditingRowId(null));
      setEditedRow(null);
    }
  };

  const handleCancelEdit = () => {
    dispatch(setEditingRowId(null));
    setEditedRow(null);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer sx={{ maxHeight: 600 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {visibleColumns.map((column) => (
                <TableCell key={column.id}>
                  <TableSortLabel
                    active={sortColumn === column.id}
                    direction={sortColumn === column.id ? sortDirection : 'asc'}
                    onClick={() => handleSort(column.id)}
                  >
                    {column.label}
                  </TableSortLabel>
                </TableCell>
              ))}
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedRows.map((row) => {
              const isEditing = editingRowId === row.id;
              const displayRow = isEditing && editedRow ? editedRow : row;

              return (
                <TableRow
                  key={row.id}
                  hover
                  onDoubleClick={() => !isEditing && handleDoubleClick(row)}
                  sx={{ cursor: isEditing ? 'default' : 'pointer' }}
                >
                  {visibleColumns.map((column) => (
                    <TableCell key={column.id}>
                      {isEditing ? (
                        <TextField
                          value={displayRow[column.id] || ''}
                          onChange={(e) => handleEditChange(column.id, e.target.value)}
                          onKeyDown={handleKeyPress}
                          size="small"
                          type={column.type === 'number' ? 'number' : 'text'}
                          fullWidth
                          autoFocus={column.id === visibleColumns[0].id}
                        />
                      ) : (
                        displayRow[column.id]
                      )}
                    </TableCell>
                  ))}
                  <TableCell>
                    {isEditing ? (
                      <>
                        <Tooltip title="Save">
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={handleSaveEdit}
                          >
                            ✓
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Cancel">
                          <IconButton
                            size="small"
                            color="secondary"
                            onClick={handleCancelEdit}
                          >
                            ✕
                          </IconButton>
                        </Tooltip>
                      </>
                    ) : (
                      <>
                        <Tooltip title="Edit">
                          <IconButton
                            size="small"
                            onClick={() => handleDoubleClick(row)}
                          >
                            <Edit fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            size="small"
                            onClick={() => onDeleteRow(row.id)}
                          >
                            <Delete fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={sortedRows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
};

export default DataTable;
