import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { LeaderboardHeader } from './LeaderboardHeader.jsx';

export default function DataTableNew({
    title = "LeaderBoard",
    columns,
    data,
    className = "",
}) {
    const [sortColumn, setSortColumn] = useState(null);
    const [sortDirection, setSortDirection] = useState(null);
    const [columnFilters, setColumnFilters] = useState({});
    const [visibleCount, setVisibleCount] = useState(10);


    // Filter functionality
    const filteredData = useMemo(() => {
        let filtered = data;

        Object.entries(columnFilters).forEach(([filterType, filterValue]) => {
            if (filterValue) {
                // For dropdown filters, we might need to map filter types to actual data fields
                // For now, let's assume the filter applies to any field that contains the value
                filtered = filtered.filter(row => {
                    return Object.values(row).some(cellValue => {
                        const cellStr = cellValue?.toString().toLowerCase() || '';
                        return cellStr.includes(filterValue.toLowerCase());
                    });
                });
            }
        });

        return filtered;
    }, [data, columnFilters]);

    // Sort functionality
    const sortedData = useMemo(() => {
        if (!sortColumn || !sortDirection) return filteredData;

        return [...filteredData].sort((a, b) => {
            const aVal = a[sortColumn];
            const bVal = b[sortColumn];

            // Handle numeric sorting
            if (typeof aVal === 'number' && typeof bVal === 'number') {
                return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
            }

            // Handle string sorting
            const aStr = aVal?.toString().toLowerCase() || '';
            const bStr = bVal?.toString().toLowerCase() || '';

            if (sortDirection === 'asc') {
                return aStr.localeCompare(bStr);
            } else {
                return bStr.localeCompare(aStr);
            }
        });
    }, [filteredData, sortColumn, sortDirection]);

    const handleSort = (columnKey) => {
        if (sortColumn === columnKey) {
            // Cycle through: asc -> desc -> null
            if (sortDirection === 'asc') {
                setSortDirection('desc');
            } else if (sortDirection === 'desc') {
                setSortDirection(null);
                setSortColumn(null);
            }
        } else {
            setSortColumn(columnKey);
            setSortDirection('asc');
        }
    };

    const handleFilter = (columnKey, value) => {
        setColumnFilters(prev => ({
            ...prev,
            [columnKey]: value
        }));
    };

    const getSortIcon = (columnKey) => {
        if (sortColumn !== columnKey) {
            return <div className="w-4 h-4 opacity-40">⇅</div>;
        }
        if (sortDirection === 'asc') {
            return <ChevronUp className="w-4 h-4" />;
        }
        if (sortDirection === 'desc') {
            return <ChevronDown className="w-4 h-4" />;
        }
        return <div className="w-4 h-4 opacity-40">⇅</div>;
    };

    const handleFilterChange = (category) => {
        // Simple filter logic - you can customize this based on your data structure
        console.log('Filter selected:', category);
        // For now, we'll implement a basic filter that searches across all fields
        const newFilters = { category: category.toLowerCase() };
        setColumnFilters(newFilters);
    };

    const handleSortChange = (option) => {
        console.log('Sort selected:', option);
        // Map sort options to actual sorting logic
        switch (option) {
            case 'Ascending':
                setSortColumn('name');
                setSortDirection('asc');
                break;
            case 'Descending':
                setSortColumn('name');
                setSortDirection('desc');
                break;
            case 'A–Z Order':
                setSortColumn('name');
                setSortDirection('asc');
                break;
            case 'Male':
            case 'Female':
                // Filter by gender
                setColumnFilters({ gender: option.toLowerCase() });
                break;
            default:
                setSortColumn(null);
                setSortDirection(null);
        }
    };

    return (
        <div className={`w-full ${className}`}>
            {/* Header Component */}
            <LeaderboardHeader
                title={title}
                onFilterChange={handleFilterChange}
                onSortChange={handleSortChange}
            />

            {/* Table */}
            <div className="bg-white rounded-lg border border-gray-200 ml-8 mr-13">
                <div
                    className="max-h-100 overflow-y-auto scrollable"
                    onScroll={(e) => {
                        const { scrollTop, scrollHeight, clientHeight } = e.target;
                        if (scrollTop + clientHeight >= scrollHeight - 10) {
                            // 🔹 Load next 10 rows when scrolled to bottom
                            setVisibleCount((prev) => Math.min(prev + 10, sortedData.length));
                        }
                    }}
                >
                    <table className="min-w-full">
                        <thead className="bg-[var(--bg-secondary)]">
                            <tr>
                                {columns.map((column) => (
                                    <th
                                        key={column.key}
                                        className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200 
  ${column.sortable !== false ? 'cursor-pointer' : ''} 
  ${column.className || ''}`}
                                        onClick={() => column.sortable !== false && handleSort(column.key)}
                                    >
                                        <div className="flex items-center gap-2">
                                            <span>{column.label}</span>
                                            {column.sortable !== false && (
                                                <div className="ml-auto">
                                                    {getSortIcon(column.key)}
                                                </div>
                                            )}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {sortedData.length === 0 ? (
                                <tr>
                                    <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-500">
                                        No data found
                                    </td>
                                </tr>
                            ) : (
                                sortedData.slice(0, visibleCount).map((row, index) => (
                                    <tr key={index} className="transition-colors duration-200">
                                        {columns.map((column) => (
                                            <td
                                                key={column.key}
                                                className={`px-6 py-2 whitespace-nowrap text-sm ${column.className || ''}`}
                                            >
                                                {column.render
                                                    ? column.render(row[column.key], row)
                                                    : row[column.key]}
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            )}
                        </tbody>

                    </table>
                </div>
            </div>


        </div>
    );
}
