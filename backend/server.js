const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// --- Middleware ---
// 1. Allow our frontend to talk to us
app.use(cors()); 
// 2. Allow the server to understand incoming JSON data
app.use(express.json()); 

// --- Routes ---
// This is the API endpoint our frontend will call
app.post('/calculate', (req, res) => {
    try {
        const { num1, num2, operation } = req.body;

        // Data validation
        if (typeof num1 !== 'number' || typeof num2 !== 'number') {
            return res.status(400).json({ error: 'Invalid input. Numbers are required.' });
        }

        let result;
        switch (operation) {
            case '+':
                result = num1 + num2;
                break;
            case '-':
                result = num1 - num2;
                break;
            case '*':
                result = num1 * num2;
                break;
            case '/':
                if (num2 === 0) {
                    return res.status(400).json({ error: 'Cannot divide by zero.' });
                }
                result = num1 / num2;
                break;
            default:
                return res.status(400).json({ error: 'Invalid operation.' });
        }

        // Send the answer back to the frontend
        res.json({ result: result });

    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// --- Start the Server ---
app.listen(PORT, () => {
    console.log(`Backend server is running on http://localhost:${PORT}`);
});