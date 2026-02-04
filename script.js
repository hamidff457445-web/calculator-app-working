// COMPLETE FIXED CALCULATOR WITH KEYBOARD SUPPORT
document.addEventListener('DOMContentLoaded', function() {
    console.log("✅ Calculator starting...");
    
    const display = document.getElementById('result');
    let currentValue = '0';
    
    // Update display function
    function updateDisplay() {
        display.value = currentValue;
    }
    
    // Initialize display
    updateDisplay();
    
    // =====================================
    // MOUSE CLICK HANDLERS (Buttons)
    // =====================================
    
    // Number buttons (0-9) - SIMPLE DIRECT APPROACH
    document.querySelector('button[onclick*="appendToDisplay(\'7\')"]')?.addEventListener('click', () => appendToDisplay('7'));
    document.querySelector('button[onclick*="appendToDisplay(\'8\')"]')?.addEventListener('click', () => appendToDisplay('8'));
    document.querySelector('button[onclick*="appendToDisplay(\'9\')"]')?.addEventListener('click', () => appendToDisplay('9'));
    document.querySelector('button[onclick*="appendToDisplay(\'4\')"]')?.addEventListener('click', () => appendToDisplay('4'));
    document.querySelector('button[onclick*="appendToDisplay(\'5\')"]')?.addEventListener('click', () => appendToDisplay('5'));
    document.querySelector('button[onclick*="appendToDisplay(\'6\')"]')?.addEventListener('click', () => appendToDisplay('6'));
    document.querySelector('button[onclick*="appendToDisplay(\'1\')"]')?.addEventListener('click', () => appendToDisplay('1'));
    document.querySelector('button[onclick*="appendToDisplay(\'2\')"]')?.addEventListener('click', () => appendToDisplay('2'));
    document.querySelector('button[onclick*="appendToDisplay(\'3\')"]')?.addEventListener('click', () => appendToDisplay('3'));
    document.querySelector('button[onclick*="appendToDisplay(\'0\')"]')?.addEventListener('click', () => appendToDisplay('0'));
    
    // Operation buttons
    document.querySelector('button[onclick*="appendToDisplay(\'+\')"]')?.addEventListener('click', () => appendToDisplay('+'));
    document.querySelector('button[onclick*="appendToDisplay(\'-\')"]')?.addEventListener('click', () => appendToDisplay('-'));
    document.querySelector('button[onclick*="appendToDisplay(\'*\')"]')?.addEventListener('click', () => appendToDisplay('*'));
    document.querySelector('button[onclick*="appendToDisplay(\'/\')"]')?.addEventListener('click', () => appendToDisplay('/'));
    document.querySelector('button[onclick*="appendToDisplay(\'%\')"]')?.addEventListener('click', () => appendToDisplay('%'));
    document.querySelector('button[onclick*="appendToDisplay(\'.\')"]')?.addEventListener('click', () => appendToDisplay('.'));
    
    // Clear button
    document.querySelector('button[onclick*="clearDisplay()"]')?.addEventListener('click', clearDisplay);
    
    // Delete button
    document.querySelector('button[onclick*="deleteLast()"]')?.addEventListener('click', deleteLast);
    
    // Equals button
    document.querySelector('button[onclick*="calculate()"]')?.addEventListener('click', calculate);
    
    // =====================================
    // KEYBOARD HANDLER (FIXED)
    // =====================================
    
    document.addEventListener('keydown', function(event) {
        console.log("Key pressed:", event.key);
        
        // Prevent default for calculator keys
        if (/[0-9+\-*/.=]|Enter|Escape|Backspace|%/.test(event.key)) {
            event.preventDefault();
        }
        
        const key = event.key;
        
        // Handle number keys (0-9)
        if (key >= '0' && key <= '9') {
            appendToDisplay(key);
        }
        // Handle operation keys
        else if (key === '+') {
            appendToDisplay('+');
        }
        else if (key === '-') {
            appendToDisplay('-');
        }
        else if (key === '*') {
            appendToDisplay('*');
        }
        else if (key === '/') {
            appendToDisplay('/');
        }
        else if (key === '.') {
            appendToDisplay('.');
        }
        else if (key === '%') {
            appendToDisplay('%');
        }
        // Handle Enter/Equals key - FIXED!
        else if (key === 'Enter' || key === '=') {
            console.log("Enter key pressed - Calculating...");
            calculate();
        }
        // Handle Escape key (Clear)
        else if (key === 'Escape') {
            clearDisplay();
        }
        // Handle Backspace key (Delete)
        else if (key === 'Backspace') {
            deleteLast();
        }
    });
    
    // =====================================
    // CALCULATOR FUNCTIONS
    // =====================================
    
    // Append value to display
    function appendToDisplay(value) {
        console.log("Appending:", value);
        
        if (currentValue === '0' || currentValue === 'Error') {
            currentValue = value;
        } else {
            currentValue += value;
        }
        
        updateDisplay();
    }
    
    // Clear display
    function clearDisplay() {
        console.log("Clearing display");
        currentValue = '0';
        updateDisplay();
    }
    
    // Delete last character
    function deleteLast() {
        console.log("Deleting last character");
        if (currentValue.length > 1) {
            currentValue = currentValue.slice(0, -1);
        } else {
            currentValue = '0';
        }
        updateDisplay();
    }
    
    // Calculate result - FIXED VERSION
    function calculate() {
        console.log("Calculating:", currentValue);
        
        // If nothing to calculate, return
        if (currentValue === '0' || currentValue === 'Error') {
            return;
        }
        
        try {
            // Replace display symbols with JavaScript operators
            let expression = currentValue
                .replace(/×/g, '*')
                .replace(/÷/g, '/')
                .replace(/−/g, '-');
            
            console.log("Expression to calculate:", expression);
            
            // Check if expression ends with operator
            const lastChar = expression.slice(-1);
            if (['+', '-', '*', '/', '%'].includes(lastChar)) {
                // Remove last operator if expression ends with it
                expression = expression.slice(0, -1);
            }
            
            // If expression is empty after removing operator, return
            if (expression === '' || expression === '0') {
                currentValue = '0';
                updateDisplay();
                return;
            }
            
            // Handle percentage calculation
            if (expression.includes('%')) {
                // Simple percentage: convert 50% to 0.5
                expression = expression.replace(/(\d+)%/g, '($1/100)');
            }
            
            // Calculate using Function constructor (safe eval)
            const result = Function('"use strict"; return (' + expression + ')')();
            
            console.log("Result:", result);
            
            // Format result
            let formattedResult;
            if (Number.isInteger(result)) {
                formattedResult = result.toString();
            } else {
                formattedResult = parseFloat(result.toFixed(8)).toString();
                // Remove trailing zeros
                formattedResult = parseFloat(formattedResult).toString();
            }
            
            // Update display with result
            currentValue = formattedResult;
            updateDisplay();
            
            console.log("✅ Calculation successful!");
            
        } catch (error) {
            console.error("❌ Calculation error:", error);
            currentValue = 'Error';
            updateDisplay();
            
            // Auto clear error after 2 seconds
            setTimeout(() => {
                if (currentValue === 'Error') {
                    clearDisplay();
                }
            }, 2000);
        }
    }
    
    // =====================================
    // TEST FUNCTION
    // =====================================
    
    function testCalculator() {
        console.log("\n=== TESTING CALCULATOR ===");
        
        // Test 1: 5 + 3 = 8
        clearDisplay();
        appendToDisplay('5');
        appendToDisplay('+');
        appendToDisplay('3');
        calculate();
        console.log("Test 1 - 5+3 =", currentValue, currentValue === '8' ? '✅' : '❌');
        
        // Test 2: 9 * 2 = 18
        setTimeout(() => {
            clearDisplay();
            appendToDisplay('9');
            appendToDisplay('*');
            appendToDisplay('2');
            calculate();
            console.log("Test 2 - 9*2 =", currentValue, currentValue === '18' ? '✅' : '❌');
        }, 100);
        
        // Test 3: Keyboard test simulation
        setTimeout(() => {
            console.log("\n=== KEYBOARD TEST ===");
            console.log("Press '5' then '+' then '3' then 'Enter'");
            console.log("Should show: 8");
        }, 200);
    }
    
    // Run test after 1 second
    setTimeout(testCalculator, 1000);
    
    console.log("✅ Calculator ready! Use mouse or keyboard.");
});

// Global functions for onclick attributes
window.appendToDisplay = function(value) {
    const display = document.getElementById('result');
    let currentValue = display.value;
    
    if (currentValue === '0' || currentValue === 'Error') {
        currentValue = value;
    } else {
        currentValue += value;
    }
    
    display.value = currentValue;
};

window.clearDisplay = function() {
    document.getElementById('result').value = '0';
};

window.deleteLast = function() {
    const display = document.getElementById('result');
    let currentValue = display.value;
    
    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue = '0';
    }
    
    display.value = currentValue;
};

window.calculate = function() {
    const display = document.getElementById('result');
    let expression = display.value;
    
    console.log("Calculate called with:", expression);
    
    if (expression === '0' || expression === 'Error') return;
    
    try {
        // Replace symbols
        expression = expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
        
        // Remove trailing operator
        const lastChar = expression.slice(-1);
        if (['+', '-', '*', '/', '%'].includes(lastChar)) {
            expression = expression.slice(0, -1);
        }
        
        // Calculate
        const result = Function('"use strict"; return (' + expression + ')')();
        
        // Format
        let formattedResult;
        if (Number.isInteger(result)) {
            formattedResult = result.toString();
        } else {
            formattedResult = parseFloat(result.toFixed(8)).toString();
        }
        
        display.value = formattedResult;
        
    } catch (error) {
        console.error("Calculation error:", error);
        display.value = 'Error';
        
        setTimeout(() => {
            if (display.value === 'Error') {
                display.value = '0';
            }
        }, 2000);
    }
};