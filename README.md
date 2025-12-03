# Reusable Data Table Component

A reusable, type-safe Data Table component built with **React 18**, **TypeScript**, and **Vite**.

## Features

- **Configurable columns and rows** via props
- **TypeScript generics** for type safety and scalability
- **Column sorting** (ascending/descending) by clicking headers
- **Single row selection** with highlight and callback (`onRowSelect`)
- **Global and per-column search/filter** with text highlighting
- **Responsive design**: horizontal scroll on small screens
- **CSS Modules** for styling, including hover and selected-row states
- **Demo page** showing sorting, filtering, selection, and responsiveness

## Demo

Run locally and visit the demo page to see all features in action.

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Usage

The `DataTable` component is generic and type-safe:

```tsx
<DataTable<User>
  data={users}
  columns={userColumns}
  onRowSelect={(row) => console.log(row)}
/>
```

- **`data`**: Array of objects (rows)
- **`columns`**: Array of `{ key, label, sortable }` referencing keys of the data type
- **`onRowSelect`**: Callback for row selection (returns row or null)
- **`searchable`**: (optional) Show/hide global search bar

See `src/pages/DemoTable.tsx` for a full example.

---

## Design Approach & Reasoning

- **Type Safety**: All props and callbacks are fully typed using TypeScript generics. Columns reference `keyof T` for strict type safety.
- **Reusability**: The component is generic and can be used for any data type.
- **State Management**: Internal state for sorting, selection, and search. All state is local to the table.
- **Styling**: CSS Modules for encapsulated, maintainable styles. Responsive and accessible.
- **Performance**: Uses `useMemo` for efficient sorting and filtering.
- **UI/UX**: Clear visual feedback for sorting, selection, and empty states. Text highlighting for search matches.

---

## Trade-offs & Shortcuts

- No pagination or virtualization (for simplicity)
- No multi-row selection (single selection only)
- No Storybook (demo page included instead)
- No external UI frameworks (pure CSS Modules)

---

## Libraries Used

- **React**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool
- **CSS Modules**: Scoped styling

No additional libraries were used for table logic to keep the implementation clear and maintainable.

---

## File Structure

- `src/components/DataTable/` — DataTable component, types, and styles
- `src/pages/DemoTable.tsx` — Demo page
- `src/data/userData.ts` — Example data and column config

---

## License

MIT
