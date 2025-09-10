
declare module 'wx-svelte-grid' {
  import type { SvelteComponent } from 'svelte';

  export interface Column<T = any> {
    field: keyof T | string;
    header?: string;
    width?: number | string;
    sortable?: boolean;
    filter?: 'text' | 'number' | 'date' | boolean;
  }

  export interface GridProps<T = any> {
    data: T[];
    columns: Column<T>[];
    sortable?: boolean;
    filterable?: boolean;
    pageable?: boolean;
    page?: number;
    pageSize?: number;
    total?: number;
    virtualScroll?: boolean;
    rowDrag?: boolean;
  }

  export default class Grid<T = any> extends SvelteComponent<GridProps<T>> {}
}
