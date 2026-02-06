const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 5000;
const OLLAMA_URL = 'http://localhost:11434';

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Backend is running! Please access the frontend at <a href="http://localhost:5173">http://localhost:5173</a>');
});

// Endpoint to list available models
app.get('/api/models', async (req, res) => {
    try {
        const response = await axios.get(`${OLLAMA_URL}/api/tags`);
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching models:', error.message);
        res.status(500).json({ error: 'Failed to fetch models from Ollama' });
    }
});

// Endpoint to generate email
app.post('/api/generate', async (req, res) => {
    const { recipient, context, tone, model } = req.body;

    if (!recipient || !context || !tone || !model) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const prompt = `
    You are an expert professional email writer. 
    Write an email with the following details:
    - Recipient: ${recipient}
    - Topic/Context: ${context}
    - Tone: ${tone}

    The email should be well-structured, clear, and ready to send. 
    Do not include any conversational filler before or after the email. 
    Just output the subject line (prefixed with 'Subject: ') and the email body.
    `;

    console.log("--- New Request ---");
    console.log("Input:", { recipient, context, tone, model });
    console.log("Constructed Prompt:\n", prompt);

    // For streaming, we need to handle the axios response as a stream
    try {
        console.log("Sending streaming request to Ollama...");
        const response = await axios.post(`${OLLAMA_URL}/api/generate`, {
            model: model,
            prompt: prompt,
            stream: true
        }, {
            responseType: 'stream'
        });

        console.log("Ollama Stream Started");

        // Pipe the Ollama stream directly to the client response
        response.data.pipe(res);

        response.data.on('end', () => {
            console.log("Ollama Stream Ended");
        });

    } catch (error) {
        console.error('Error generating email:', error.message);
        // If headers haven't been sent, send error json
        if (!res.headersSent) {
            res.status(500).json({ error: 'Failed to generate email' });
        }
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
