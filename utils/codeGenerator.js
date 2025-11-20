/**
 * Generates a random alphanumeric code of length between 6 and 8.
 * @returns {string} The generated short code.
 */
function generateRandomCode() {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const minLength = 6;
    const maxLength = 8;
    const length = Math.floor(Math.random() * (maxLength - minLength + 1)) + minLength;
    let result = '';

    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

/**
 * Validates a custom code against the required pattern.
 * @param {string} code The custom code to validate.
 * @returns {boolean} True if valid, false otherwise.
 */
function isValidCode(code) {
    // Regex: [A-Za-z0-9] characters, length 6 to 8.
    const regex = /^[A-Za-z0-9]{6,8}$/;
    return regex.test(code);
}

module.exports = { generateRandomCode, isValidCode };