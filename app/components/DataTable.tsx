'use client';

import styles from './DataTable.module.css';
import SortIcon from './SortIcon';

export interface Column<T> {
  key: keyof T;
  header: string;
  width?: string;
}

interface DataTableProps<T extends { id: number }> {
  title: string;
  data: T[];
  columns: Column<T>[];
  selectedId: number | null;
  onRowSelect: (id: number) => void;
}

export default function DataTable<T extends { id: number }>({
  title,
  data,
  columns,
  selectedId,
  onRowSelect,
}: DataTableProps<T>) {
  return (
    <div className={styles.tableWrapper}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  style={{ width: col.width }}
                  className={styles.sortableHeader}
                >
                  <div className={styles.headerContent}>
                    <span>{col.header}</span>
                    <SortIcon/>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item.id}
                className={item.id === selectedId ? styles.selected : ''}
                onClick={() => onRowSelect(item.id)}
              >
                {columns.map((col) => (
                  <td key={`${item.id}-${String(col.key)}`}>
                   {(() => {
                    const value = String(item[col.key] ?? '');
                    const limits: Record<string, number> = {
                      customer: 150,
                      contractor: 150,
                      paymentComment: 300,
                      accountantComment: 300,
                      paymentPurpose: 500,
                      qualification: 10,
                    };

                    const limit = limits[String(col.key)];
                    if (limit && value.length > limit) {
                      return value.slice(0, limit) + '…';
                    }
                    return value;
                  })()}
                </td>                  
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.paginationPlaceholder}>
        <span>Страница 1 из 10</span>
        <button>&lt;</button>
        <button>&gt;</button>
      </div>
    </div>
  );
}