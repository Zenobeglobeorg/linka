import React from 'react';

const TableSkeleton: React.FC = () => {
  const rows = Array(8).fill(0);

  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg animate-pulse">
      <div className="flex items-center justify-between flex-column md:flex-row flex-wrap space-y-4 md:space-y-0 py-4 bg-white dark:bg-gray-900">
        <div className="relative w-80">
          <div className="h-10 bg-gray-200 rounded-lg dark:bg-gray-700"></div>
        </div>
      </div>
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th scope="col" className="px-6 py-3">
              ...
            </th>
            <th scope="col" className="px-6 py-3">
              ...
            </th>
            <th scope="col" className="px-6 py-3">
              ...
            </th>
            <th scope="col" className="px-6 py-3">
              ...
            </th>
            <th scope="col" className="px-6 py-3">
              ...
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, index) => (
            <tr key={index} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
              <td className="px-6 py-4">
                <div className="h-6 bg-gray-200 rounded dark:bg-gray-700"></div>
              </td>
              <td className="px-6 py-4">
                <div className="h-6 bg-gray-200 rounded dark:bg-gray-700"></div>
              </td>
              <td className="px-6 py-4">
                <div className="h-6 bg-gray-200 rounded dark:bg-gray-700"></div>
              </td>
              <td className="px-6 py-4">
                <div className="h-6 bg-gray-200 rounded dark:bg-gray-700"></div>
              </td>
              <td className="px-6 py-4">
                <div className="h-6 bg-gray-200 rounded dark:bg-gray-700"></div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-between py-4 bg-white dark:bg-gray-900">
        <div className="w-20 h-10 bg-gray-200 rounded dark:bg-gray-700"></div>
        <div className="w-20 h-10 bg-gray-200 rounded dark:bg-gray-700"></div>
        <div className="w-20 h-10 bg-gray-200 rounded dark:bg-gray-700"></div>
      </div>
    </div>
  );
};

export default TableSkeleton;
