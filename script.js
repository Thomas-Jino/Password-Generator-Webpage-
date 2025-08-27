// 3.js

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const passwordDisplay = document.getElementById('generatedpassword');

    form.addEventListener('submit', function (e) {
        e.preventDefault(); // Prevent form from reloading the page

        const length = parseInt(document.getElementById('pass-length').value);
        const includeLower = document.getElementById('Includelowercase').checked;
        const includeUpper = document.getElementById('Includeuppercase').checked;
        const includeNumbers = document.getElementById('Includenumbers').checked;
        const includeSymbols = document.getElementById('Includesymbols').checked;

        if (!length || length <= 0) {
            passwordDisplay.textContent = 'Please enter a valid length.';
            return;
        }
        if (length >= 30) {
            passwordDisplay.textContent = 'Length should be less than 30';
            return;
        }

        if (!includeLower && !includeUpper && !includeNumbers && !includeSymbols) {
            passwordDisplay.textContent = 'Select at least one option.';
            return;
        }

        const lowerChars = 'abcdefghijklmnopqrstuvwxyz';
        const upperChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const numberChars = '0123456789';
        const symbolChars = '!@#$%^&*()-_=+[]{}|;:,.<>?/';

        let allChars = '';
        if (includeLower) allChars += lowerChars;
        if (includeUpper) allChars += upperChars;
        if (includeNumbers) allChars += numberChars;
        if (includeSymbols) allChars += symbolChars;

        let password = '';
        for (let i = 0; i < length; i++) {
            const randIndex = Math.floor(Math.random() * allChars.length);
            password += allChars[randIndex];
        }

        passwordDisplay.textContent = `Generated Password : ${password}`;
    });
});
