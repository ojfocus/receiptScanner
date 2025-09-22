/**
 * Calculates a SHA-256 checksum for a given string.
 * @param str The string to hash.
 * @returns A promise that resolves with the hash as a hexadecimal string.
 */
export const calculateChecksum = async (str: string): Promise<string> => {
    const buffer = new TextEncoder().encode(str);
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
};
