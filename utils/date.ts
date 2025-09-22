export const getThisMonthRange = () => {
    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return { startDate, endDate };
};

export const getLast3MonthsRange = () => {
    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth() - 2, 1);
    const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return { startDate, endDate };
};

export const getThisYearRange = () => {
    const now = new Date();
    const startDate = new Date(now.getFullYear(), 0, 1);
    const endDate = new Date(now.getFullYear(), 11, 31);
    return { startDate, endDate };
};

export const getInitialDateFilter = () => {
    const { startDate, endDate } = getThisMonthRange();
    return { key: 'this_month' as const, startDate, endDate };
}

/**
 * Formats a Date object into 'YYYY-MM-DD' string for date input fields.
 */
export const formatDateForInput = (date: Date): string => {
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) 
        month = '0' + month;
    if (day.length < 2) 
        day = '0' + day;

    return [year, month, day].join('-');
}

/**
 * Formats a date string (YYYY-MM-DD) for display
 */
export const formatDisplayDate = (dateString: string) => {
    // Adding a time to handle potential timezone issues with parsing YYYY-MM-DD
    const date = new Date(`${dateString}T12:00:00Z`);
    return date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC'
    });
};
