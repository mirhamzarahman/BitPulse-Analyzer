/**
 * BitPulse Analyzer
 * Counts active binary signals (1 bits) in a number.
 *
 * Uses Brian Kernighan's Algorithm:
 * number = number & (number - 1)
 */

/**
 * Counts the number of set bits in a binary number.
 *
 * @param {number} value - Decimal number to analyze
 * @returns {number} - Total active bits
 */
function countActiveBits(value) {
    let activeBitCount = 0;

    while (value !== 0) {
        // Removes the lowest active bit (1)
        value = value & (value - 1);

        activeBitCount++;
    }

    return activeBitCount;
}


// Example usage
const signalValue = 11;

const result = countActiveBits(signalValue);

console.log(`Input: ${signalValue}`);
console.log(`Active Binary Signals: ${result}`);
