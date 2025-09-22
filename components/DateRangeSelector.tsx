import React, { useState, useEffect } from 'react';
import { getThisMonthRange, getLast3MonthsRange, getThisYearRange, formatDateForInput } from '../utils/date';

export type DateRangeKey = 'this_month' | 'last_3_months' | 'this_year' | 'custom';

export interface DateFilter {
  key: DateRangeKey;
  startDate: Date;
  endDate: Date;
}

interface DateRangeSelectorProps {
  dateFilter: DateFilter;
  onDateFilterChange: (filter: DateFilter) => void;
}

const ranges: { key: DateRangeKey; label: string, getRange: () => {startDate: Date, endDate: Date} }[] = [
    { key: 'this_month', label: 'This Month', getRange: getThisMonthRange },
    { key: 'last_3_months', label: 'Last 3 Months', getRange: getLast3MonthsRange },
    { key: 'this_year', label: 'This Year', getRange: getThisYearRange },
];

export const DateRangeSelector: React.FC<DateRangeSelectorProps> = ({ dateFilter, onDateFilterChange }) => {
    const [customStart, setCustomStart] = useState(formatDateForInput(dateFilter.startDate));
    const [customEnd, setCustomEnd] = useState(formatDateForInput(dateFilter.endDate));

    useEffect(() => {
        setCustomStart(formatDateForInput(dateFilter.startDate));
        setCustomEnd(formatDateForInput(dateFilter.endDate));
    }, [dateFilter]);

    const handlePresetClick = (key: DateRangeKey, getRange: () => {startDate: Date, endDate: Date}) => {
        onDateFilterChange({ key, ...getRange() });
    };

    const handleCustomDateChange = () => {
        const startDate = new Date(customStart);
        const endDate = new Date(customEnd);
        // Ensure start date is not after end date
        if (startDate.getTime() > endDate.getTime()) {
             onDateFilterChange({ key: 'custom', startDate: endDate, endDate: startDate });
        } else {
            onDateFilterChange({ key: 'custom', startDate, endDate });
        }
    };
    
  return (
    <div className="flex flex-col items-center gap-2">
        <div className="flex justify-center items-center bg-white p-1 rounded-lg shadow-sm space-x-1">
            {ranges.map(({ key, label, getRange }) => (
                <button
                key={key}
                onClick={() => handlePresetClick(key, getRange)}
                className={`px-3 py-1.5 text-sm font-semibold text-white rounded-md transition-colors duration-200 focus:outline-none ${
                    dateFilter.key === key
                    ? 'bg-blue-600 shadow'
                    : 'bg-blue-500 hover:bg-blue-600'
                }`}
                >
                {label}
                </button>
            ))}
             <button
                onClick={() => onDateFilterChange({key: 'custom', startDate: dateFilter.startDate, endDate: dateFilter.endDate})}
                className={`px-3 py-1.5 text-sm font-semibold text-white rounded-md transition-colors duration-200 focus:outline-none ${
                    dateFilter.key === 'custom'
                    ? 'bg-green-600 shadow'
                    : 'bg-green-500 hover:bg-green-600'
                }`}
             >
                Custom
             </button>
        </div>
        {dateFilter.key === 'custom' && (
            <div className="flex items-center gap-2 p-2 bg-white rounded-lg shadow-sm animate-fade-in">
                 <input 
                    type="date"
                    value={customStart}
                    onChange={(e) => setCustomStart(e.target.value)}
                    onBlur={handleCustomDateChange}
                    className="bg-white border border-gray-300 text-gray-900 text-sm p-1 rounded-md focus:ring-green-500 focus:border-green-500 [color-scheme:light]"
                 />
                 <span className="text-gray-500 text-sm">to</span>
                 <input 
                    type="date"
                    value={customEnd}
                    onChange={(e) => setCustomEnd(e.target.value)}
                    onBlur={handleCustomDateChange}
                    className="bg-white border border-gray-300 text-gray-900 text-sm p-1 rounded-md focus:ring-green-500 focus:border-green-500 [color-scheme:light]"
                 />
            </div>
        )}
    </div>
  );
};