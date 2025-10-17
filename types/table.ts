export interface TableRow {
  id: string;
  name: string;
  email: string;
  age: number;
  role: string;
  department?: string;
  location?: string;
  [key: string]: string | number | undefined;
}

export interface Column {
  id: string;
  label: string;
  visible: boolean;
  width?: number;
  type?: 'string' | 'number';
}

export interface TableState {
  rows: TableRow[];
  columns: Column[];
  searchQuery: string;
  sortColumn: string | null;
  sortDirection: 'asc' | 'desc';
  page: number;
  rowsPerPage: number;
  editingRowId: string | null;
}

export type SortDirection = 'asc' | 'desc';
