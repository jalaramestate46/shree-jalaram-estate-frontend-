import clsx from "clsx";
import moment from "moment";
import { twMerge } from "tailwind-merge";

/**
 * Truncates a string to a specified maximum length.
 * If the string exceeds the limit, it appends "..." at the end.
 *
 * @param {string} text - The input string to be truncated.
 * @param {number} maxLength - The maximum allowed length of the string.
 * @returns {string} - The truncated string with "..." if needed.
 */
export function truncateText(text, maxLength) {
    // Check if the input is a valid string
    if (typeof text !== 'string') return '';

    // If the string is within the limit, return it as-is
    if (text.length <= maxLength) return text;

    // Otherwise, slice the string and append "..."
    return text.slice(0, maxLength) + '...';
}


/**
 * Custom date format
 * @param {string | number} timestamp 
 * @param format 
 * @returns 
 */
export const formatDate = (timestamp, format = "L") => {
    if (typeof timestamp === "number") {
        if (timestamp.toString().length === 10) {
            return moment.unix(timestamp).format(format);
        } else if (timestamp.toString().length === 13) {
            return moment.unix(timestamp).format(format);
        }
    }

    return moment(timestamp).format(format);
}


/**
 * Covert date to time ago format
 * @param {string} date 
 * @returns 
 */
export function timeAgo(date) {

    if (!date) return "Bad date";

    return moment(date).fromNow();
}

/**
 * Create initials from name
 * @param {string} inputName 
 * @returns 
 */
export function getInitials(inputName) {
    const names = inputName.split(' ');
    let initials = names[0].substring(0, 1).toUpperCase();

    if (names.length > 1) {
        initials += names[names.length - 1].substring(0, 1).toUpperCase();
    }

    return initials;
}

/**
 * classNames utility function
 * @param {ClassValue[]} inputs 
 * @returns 
 */
export function classNames(...inputs) {
    return twMerge(clsx(inputs))
}

/**
 * classNames utility function
 * @param {ClassValue[]} inputs 
 * @returns 
 */
export function cn(...inputs) {
    return twMerge(clsx(inputs))
}