export type Column<T> = {
  key: keyof T;
  label: string;
  sortable?: boolean;
};

export type SortOrder = "asc" | "desc";

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onRowSelect?: (row: T | null) => void;
  searchable?: boolean;
}
