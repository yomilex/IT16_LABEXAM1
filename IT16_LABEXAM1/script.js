/**
 * Caesar Cipher Application
 * A premium, accessible encryption/decryption tool
 */

// ============================================
// Theme Management
// ============================================

/**
 * Initialize theme based on saved preference or system preference
 */
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (prefersDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
}

/**
 * Toggle between light and dark themes
 */
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// Initialize theme immediately to prevent flash
initTheme();

// ============================================
// DOM Element References
// ============================================
const elements = {
    fullName: document.getElementById('fullName'),
    yearLevel: document.getElementById('yearLevel'),
    course: document.getElementById('course'),
    shiftKey: document.getElementById('shiftKey'),
    rangeFill: document.getElementById('rangeFill'),
    plaintextResult: document.getElementById('plaintextResult'),
    encryptedResult: document.getElementById('encryptedResult'),
    decryptedResult: document.getElementById('decryptedResult'),
    toast: document.getElementById('toast'),
    errors: {
        name: document.getElementById('nameError'),
        year: document.getElementById('yearError'),
        course: document.getElementById('courseError'),
        shift: document.getElementById('shiftError')
    }
};

// Year level suffixes mapping
const yearSuffixes = {
    '1': '1ST YEAR',
    '2': '2ND YEAR',
    '3': '3RD YEAR',
    '4': '4TH YEAR'
};

// ============================================
// Caesar Cipher Core Functions
// ============================================

/**
 * Encrypts text using Caesar cipher algorithm
 * E = (X + N) mod 26
 * @param {string} text - The plaintext to encrypt
 * @param {number} shift - The shift key (1-25)
 * @returns {string} The encrypted ciphertext
 */
function encrypt(text, shift) {
    return text.toUpperCase().split('').map(char => {
        if (char >= 'A' && char <= 'Z') {
            const charCode = char.charCodeAt(0);
            const shifted = ((charCode - 65 + shift) % 26) + 65;
            return String.fromCharCode(shifted);
        }
        return char;
    }).join('');
}

/**
 * Decrypts text using Caesar cipher algorithm
 * D = (X - N) mod 26
 * @param {string} text - The ciphertext to decrypt
 * @param {number} shift - The shift key (1-25)
 * @returns {string} The decrypted plaintext
 */
function decrypt(text, shift) {
    return text.toUpperCase().split('').map(char => {
        if (char >= 'A' && char <= 'Z') {
            const charCode = char.charCodeAt(0);
            const shifted = ((charCode - 65 - shift + 26) % 26) + 65;
            return String.fromCharCode(shifted);
        }
        return char;
    }).join('');
}

// ============================================
// Validation Functions
// ============================================

/**
 * Validates all input fields
 * @returns {boolean} True if all fields are valid
 */
function validateInputs() {
    let isValid = true;
    hideAllErrors();

    // Validate Full Name
    const name = elements.fullName.value.trim();
    if (!name || !/^[A-Za-z\s]+$/.test(name)) {
        showError('name');
        elements.fullName.classList.add('error');
        isValid = false;
    } else {
        elements.fullName.classList.remove('error');
    }

    // Validate Year Level
    if (!elements.yearLevel.value) {
        showError('year');
        elements.yearLevel.classList.add('error');
        isValid = false;
    } else {
        elements.yearLevel.classList.remove('error');
    }

    // Validate Course
    if (!elements.course.value) {
        showError('course');
        elements.course.classList.add('error');
        isValid = false;
    } else {
        elements.course.classList.remove('error');
    }

    // Validate Shift Key
    const shift = parseInt(elements.shiftKey.value, 10);
    if (isNaN(shift) || shift < 1 || shift > 25) {
        showError('shift');
        elements.shiftKey.classList.add('error');
        isValid = false;
    } else {
        elements.shiftKey.classList.remove('error');
    }

    return isValid;
}

/**
 * Shows an error message for a specific field
 * @param {string} field - The field name (name, year, course, shift)
 */
function showError(field) {
    elements.errors[field].classList.add('show');
}

/**
 * Hides all error messages
 */
function hideAllErrors() {
    Object.values(elements.errors).forEach(error => {
        error.classList.remove('show');
    });
}

// ============================================
// Plaintext Generation
// ============================================

/**
 * Generates the formatted plaintext from input fields
 * @returns {string} Formatted plaintext: "FULL NAME | YEAR | COURSE"
 */
function generatePlaintext() {
    const name = elements.fullName.value.trim().toUpperCase();
    const yearValue = elements.yearLevel.value;
    const year = yearSuffixes[yearValue] || yearValue;
    const course = elements.course.value.toUpperCase();

    return `${name} | ${year} | ${course}`;
}

// ============================================
// Event Handlers
// ============================================

/**
 * Handles the encrypt button click
 */
function handleEncrypt() {
    if (!validateInputs()) return;

    const shift = parseInt(elements.shiftKey.value, 10);
    const plaintext = generatePlaintext();
    const encrypted = encrypt(plaintext, shift);

    elements.plaintextResult.textContent = plaintext;
    elements.encryptedResult.textContent = encrypted;
    elements.decryptedResult.textContent = '—';

    // Animate results
    animateResult('plaintext');
    animateResult('encrypted');
}

/**
 * Handles the decrypt button click
 */
function handleDecrypt() {
    const encrypted = elements.encryptedResult.textContent;

    if (encrypted === '—' || !encrypted) {
        // If no encrypted text, validate and generate first
        if (!validateInputs()) return;
        handleEncrypt();
        return;
    }

    const shift = parseInt(elements.shiftKey.value, 10);
    if (isNaN(shift) || shift < 1 || shift > 25) {
        showError('shift');
        elements.shiftKey.classList.add('error');
        return;
    }

    const decrypted = decrypt(encrypted, shift);
    elements.decryptedResult.textContent = decrypted;

    animateResult('decrypted');
}

/**
 * Handles the clear/reset button click
 */
function handleClear() {
    // Clear inputs
    elements.fullName.value = '';
    elements.yearLevel.value = '';
    elements.course.value = '';
    elements.shiftKey.value = '';

    // Reset results
    elements.plaintextResult.textContent = '—';
    elements.encryptedResult.textContent = '—';
    elements.decryptedResult.textContent = '—';

    // Clear errors and styling
    hideAllErrors();
    elements.fullName.classList.remove('error');
    elements.yearLevel.classList.remove('error');
    elements.course.classList.remove('error');
    elements.shiftKey.classList.remove('error');

    // Reset range bar
    updateRangeBar(0);

    // Focus first input
    elements.fullName.focus();
}

/**
 * Animates a result panel
 * @param {string} type - The result type (plaintext, encrypted, decrypted)
 */
function animateResult(type) {
    const panel = document.querySelector(`.result-panel[data-type="${type}"]`);
    if (panel) {
        panel.style.transform = 'scale(1.02)';
        setTimeout(() => {
            panel.style.transform = '';
        }, 150);
    }
}

// ============================================
// Copy to Clipboard
// ============================================

/**
 * Copies the content of a result element to clipboard
 * @param {string} elementId - The ID of the element to copy from
 */
async function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    const text = element.textContent;

    if (text === '—' || !text) {
        showToast('Nothing to copy');
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        showToast('Copied to clipboard');
    } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();

        try {
            document.execCommand('copy');
            showToast('Copied to clipboard');
        } catch (e) {
            showToast('Failed to copy');
        }

        document.body.removeChild(textarea);
    }
}

/**
 * Shows a toast notification
 * @param {string} message - The message to display
 */
function showToast(message) {
    const toastMessage = elements.toast.querySelector('.toast-message');
    toastMessage.textContent = message;

    elements.toast.classList.add('show');

    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, 2000);
}

// ============================================
// Range Bar Visualization
// ============================================

/**
 * Updates the range bar fill based on the shift value
 * @param {number} value - The current shift value (0-25)
 */
function updateRangeBar(value) {
    const percentage = Math.min(Math.max((value - 1) / 24 * 100, 0), 100);
    elements.rangeFill.style.width = value ? `${percentage}%` : '0%';
}

// ============================================
// Event Listeners
// ============================================

// Shift key input - update range bar
elements.shiftKey.addEventListener('input', (e) => {
    const value = parseInt(e.target.value, 10);
    updateRangeBar(isNaN(value) ? 0 : value);

    // Remove error state on valid input
    if (value >= 1 && value <= 25) {
        elements.shiftKey.classList.remove('error');
        elements.errors.shift.classList.remove('show');
    }
});

// Clear error states on input
elements.fullName.addEventListener('input', () => {
    if (elements.fullName.value.trim()) {
        elements.fullName.classList.remove('error');
        elements.errors.name.classList.remove('show');
    }
});

elements.yearLevel.addEventListener('change', () => {
    if (elements.yearLevel.value) {
        elements.yearLevel.classList.remove('error');
        elements.errors.year.classList.remove('show');
    }
});

elements.course.addEventListener('change', () => {
    if (elements.course.value) {
        elements.course.classList.remove('error');
        elements.errors.course.classList.remove('show');
    }
});

// Keyboard support - Enter to encrypt
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
        e.preventDefault();
        handleEncrypt();
    }
});

// Initialize floating labels for selects with pre-selected values
document.addEventListener('DOMContentLoaded', () => {
    // Ensure selects show floating label when they have a value
    [elements.yearLevel, elements.course].forEach(select => {
        select.addEventListener('change', () => {
            if (select.value) {
                select.setAttribute('data-selected', 'true');
            } else {
                select.removeAttribute('data-selected');
            }
        });
    });

    // Theme toggle button
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        }
    });
});
