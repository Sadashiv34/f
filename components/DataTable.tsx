
import React from 'react';

interface DataTableProps<T> {
  title: string;
  columns: { key: keyof T | string; header: string; render?: (item: T) => React.ReactNode }[];
  data: T[];
}

const DataTable = <T extends { id: string },>(
  { title, columns, data }: DataTableProps<T>
) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 shadow-lg">
      <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-600 text-gray-400">
            <tr>
              {columns.map((col) => (
                <th key={String(col.key)} className="p-3 font-semibold">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={item.id} className="border-b border-slate-700 hover:bg-slate-800 transition-colors duration-200">
                {columns.map((col) => (
                  <td key={`${item.id}-${String(col.key)}`} className="p-3">
                    {col.render ? col.render(item) : String(item[col.key as keyof T] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="text-center p-4 text-gray-500">
                  No data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
