
<script lang="ts">
  import Grid, { type Column } from 'wx-svelte-grid';
  import { onMount } from 'svelte';

  export let data;

  type Person = { id: number; name: string; role: string; age: number };

  const columns: Column<Person>[] = [
    { field: 'id', header: 'ID', sortable: true, filter: 'number' },
    { field: 'name', header: 'Name', sortable: true, filter: 'text' },
    { field: 'role', header: 'Role', sortable: true, filter: 'text' },
    { field: 'age', header: 'Age', sortable: true, filter: 'number' }
  ];

  let rows: Person[] = [];
  let total = 0;
  let page = 1;
  let pageSize = 20;

  async function loadData() {
    const res = await fetch(`/api/people?page=${page}&size=${pageSize}`);
    const json = await res.json();
    rows = json.data;
    total = json.total;
  }

  onMount(loadData);

  function onPageChange(e: CustomEvent<{ page: number }>) {
    page = e.detail.page;
    loadData();
  }

  async function loadMore() {
    const res = await fetch(`/api/people?page=${page}&size=100`);
    const json = await res.json();
    rows = [...rows, ...json.data];
    page++;
  }
</script>

<h1>SVAR DataGrid i SvelteKit</h1>
<p>Hej {data?.user?.name ?? 'gäst'}!</p>

<Grid
  {columns}
  data={rows}
  sortable
  filterable
  pageable
  {page}
  {pageSize}
  {total}
  on:pageChange={onPageChange}
  virtualScroll
  on:scrollEnd={loadMore}
/>
