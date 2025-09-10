
# SVAR DataGrid Demo (SvelteKit + TypeScript)

Ett minimalt exempelprojekt som visar hur man använder **SVAR DataGrid** (`wx-svelte-grid`) i **SvelteKit** med **TypeScript**.

Projektet innehåller:
- **Serverpaginering**
- **Virtuell scroll**
- **Sortering & filtrering**
- **Global `App.PageData.user` via layout-load**

## Kom igång
```bash
pnpm install
pnpm dev
```
Appen körs på http://localhost:5173

## Struktur
```
src/
├─ lib/
│   └─ types/
│       └─ wx-svelte-grid.d.ts
├─ routes/
│   ├─ +layout.ts
│   ├─ +layout.svelte
│   ├─ +page.svelte
│   └─ api/
│       └─ people/
│            └─ +server.ts
```
