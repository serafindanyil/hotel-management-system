export const DATA_TABLE_COPY = {
  columns: 'Columns',
  rowsPerPage: 'Rows per page',
  page: (current: number, total: number) => `Page ${current} of ${total}`,
  firstPage: 'Go to the first page',
  previousPage: 'Go to the previous page',
  nextPage: 'Go to the next page',
  lastPage: 'Go to the last page',
  openMenu: 'Open menu',
  actions: 'Actions',
} as const;
