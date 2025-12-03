import React, { useState, useMemo } from "react";
import styles from "./DataTable.module.css";
import type { DataTableProps, SortOrder } from "./types";

function DataTable<T>({ data, columns, onRowSelect, searchable = true }: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");
  const [columnSearchTerms, setColumnSearchTerms] = useState<Record<string, string>>({});
  const [activeColumnSearch, setActiveColumnSearch] = useState<keyof T | null>(null);
  const [selectedRow, setSelectedRow] = useState<T | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: keyof T | null; order: SortOrder }>({
    key: null,
    order: "asc",
  });

  const handleSort = (key: keyof T) => {
    const newOrder = sortConfig.key === key && sortConfig.order === "asc" ? "desc" : "asc";
    setSortConfig({ key, order: newOrder });
  };

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return data;
    return [...data].sort((a, b) => {
      const valA = a[sortConfig.key!];
      const valB = b[sortConfig.key!];
      if (valA < valB) return sortConfig.order === "asc" ? -1 : 1;
      if (valA > valB) return sortConfig.order === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  const filteredData = sortedData.filter((row) => {
    // Global search filter
    const matchesGlobalSearch = searchTerm === "" || 
      Object.values(row as any).some((val) =>
        String(val).toLowerCase().includes(searchTerm.toLowerCase())
      );
    
    // Column-specific search filters
    const matchesColumnSearch = Object.entries(columnSearchTerms).every(([key, term]) => {
      if (!term) return true;
      const value = row[key as keyof T];
      return String(value).toLowerCase().includes(term.toLowerCase());
    });
    
    return matchesGlobalSearch && matchesColumnSearch;
  });

  const handleRowClick = (row: T) => {
    const newSelection = selectedRow === row ? null : row;
    setSelectedRow(newSelection);
    onRowSelect?.(newSelection);
  };

  const highlightMatch = (text: string, columnKey: keyof T) => {
    const terms = [];
    if (searchTerm) terms.push(searchTerm);
    const columnTerm = columnSearchTerms[String(columnKey)];
    if (columnTerm) terms.push(columnTerm);
    
    if (terms.length === 0) return text;
    
    const pattern = terms.map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const regex = new RegExp(`(${pattern})`, "gi");
    return text.replace(regex, `<mark>$1</mark>`);
  };

  const handleColumnSearchChange = (columnKey: keyof T, value: string) => {
    setColumnSearchTerms(prev => ({
      ...prev,
      [String(columnKey)]: value
    }));
  };

  const clearColumnSearch = (columnKey: keyof T) => {
    setColumnSearchTerms(prev => {
      const updated = { ...prev };
      delete updated[String(columnKey)];
      return updated;
    });
    setActiveColumnSearch(null);
  };

  const toggleColumnSearch = (columnKey: keyof T) => {
    if (activeColumnSearch === columnKey) {
      setActiveColumnSearch(null);
    } else {
      setActiveColumnSearch(columnKey);
    }
  };

  return (
    <div className={styles.container}>
      {searchable && (
        <div className={styles.searchBar}>
          <div className={styles.searchInputWrapper}>
            <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM19 19l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <input
              type="text"
              placeholder="Search across all columns..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
            {searchTerm && (
              <button 
                className={styles.clearButton}
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
          <div className={styles.resultCount}>
            {filteredData.length} {filteredData.length === 1 ? 'result' : 'results'}
          </div>
        </div>
      )}

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  onClick={() => col.sortable && !activeColumnSearch && handleSort(col.key)}
                  className={col.sortable && !activeColumnSearch ? styles.sortable : ""}
                >
                  <div className={styles.headerContent}>
                    {activeColumnSearch === col.key ? (
                      <div className={styles.columnSearchWrapper}>
                        <input
                          type="text"
                          placeholder={`Filter ${col.label}...`}
                          value={columnSearchTerms[String(col.key)] || ""}
                          onChange={(e) => handleColumnSearchChange(col.key, e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          className={styles.columnSearchInput}
                          autoFocus
                        />
                        <button
                          className={styles.columnCloseButton}
                          onClick={(e) => {
                            e.stopPropagation();
                            clearColumnSearch(col.key);
                          }}
                          aria-label="Close filter"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <>
                        <span>{col.label}</span>
                        <div className={styles.headerIcons}>
                          <button
                            className={styles.columnSearchButton}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleColumnSearch(col.key);
                            }}
                            aria-label={`Search ${col.label}`}
                          >
                            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                              <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM19 19l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </button>
                          {col.sortable && (
                            <span className={styles.sortIcons}>
                              {sortConfig.key === col.key ? (
                                sortConfig.order === "asc" ? "▲" : "▼"
                              ) : (
                                <span className={styles.sortIconsInactive}>⇅</span>
                              )}
                            </span>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className={styles.emptyState}>
                  <div className={styles.emptyStateContent}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="12" y1="8" x2="12" y2="12"/>
                      <line x1="12" y1="16" x2="12.01" y2="16"/>
                    </svg>
                    <p>No results found</p>
                    <span>Try adjusting your search terms</span>
                  </div>
                </td>
              </tr>
            ) : (
              filteredData.map((row, idx) => (
                <tr
                  key={idx}
                  onClick={() => handleRowClick(row)}
                  className={row === selectedRow ? styles.selected : ""}
                >
                  {columns.map((col) => (
                    <td 
                      key={String(col.key)} 
                      dangerouslySetInnerHTML={{
                        __html: highlightMatch(String(row[col.key]), col.key)
                      }} 
                    />
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataTable;