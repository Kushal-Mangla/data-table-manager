'use client';

import { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Stack,
  AppBar,
  Toolbar,
} from '@mui/material';
import { Settings } from '@mui/icons-material';
import DataTable from '@/components/DataTable';
import SearchBar from '@/components/SearchBar';
import ManageColumnsModal from '@/components/ManageColumnsModal';
import CSVImport from '@/components/CSVImport';
import CSVExport from '@/components/CSVExport';
import DeleteConfirmDialog from '@/components/DeleteConfirmDialog';
import ThemeToggle from '@/components/ThemeToggle';
import { useAppDispatch } from '@/store/hooks';
import { deleteRow } from '@/store/tableSlice';
import { useLocalStoragePersistence } from '@/hooks/useLocalStoragePersistence';

export default function TableManager() {
  const dispatch = useAppDispatch();
  const [columnsModalOpen, setColumnsModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState<string | null>(null);

  // Initialize localStorage persistence
  useLocalStoragePersistence();

  const handleDeleteClick = (id: string) => {
    setRowToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (rowToDelete) {
      dispatch(deleteRow(rowToDelete));
      setRowToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  const handleCancelDelete = () => {
    setRowToDelete(null);
    setDeleteDialogOpen(false);
  };

  return (
    <>
      <AppBar position="static" elevation={1}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Dynamic Data Table Manager
          </Typography>
          <ThemeToggle />
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ mb: 3 }}
            alignItems={{ xs: 'stretch', sm: 'center' }}
          >
            <Button
              variant="contained"
              startIcon={<Settings />}
              onClick={() => setColumnsModalOpen(true)}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              Manage Columns
            </Button>
            <CSVImport />
            <CSVExport />
          </Stack>

          <SearchBar />

          <DataTable onDeleteRow={handleDeleteClick} />

          <ManageColumnsModal
            open={columnsModalOpen}
            onClose={() => setColumnsModalOpen(false)}
          />

          <DeleteConfirmDialog
            open={deleteDialogOpen}
            onClose={handleCancelDelete}
            onConfirm={handleConfirmDelete}
          />
        </Box>
      </Container>
    </>
  );
}
