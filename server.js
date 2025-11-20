const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const validUrl = require('valid-url'); // Used for URL validation
const mongoose = require('mongoose');
const path = require("path");


// Load environment variables and initialize database connection
dotenv.config();
const connectDB = require('./config/db');
connectDB(); // Connect to MongoDB Atlas

const Link = require('./models/Link'); // Import the Link model
const linksApiRouter = require('./api/Links');

const app = express();
const PORT = process.env.PORT || 5001;

// --- Middleware Setup ---
app.use(cors());
app.use(express.json());

// --- Routes ---

// 1. Healthcheck Endpoint (GET /healthz)
app.get('/healthz', (req, res) => {
    res.status(200).json({
        ok: true,
        version: "1.0",
        uptime: process.uptime(),
        database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected"
    });
});

// 2. API Routes
app.use('/api/links', linksApiRouter);

// 3. Redirect Route (/:code) - CRITICAL LOGIC
app.get('/:code', async (req, res) => {
    const code = req.params.code;

    try {
        // Find link and update metrics ATOMICALLY in one go (best practice)
        const updatedLink = await Link.findOneAndUpdate(
            { shortCode: code },
            { 
                $inc: { totalClicks: 1 },             // Increment totalClicks by 1
                lastClicked: new Date()               // Set lastClicked to current time
            },
            { new: true } // Return the document *after* the update
        );

        if (!updatedLink) {
            // 4. Deletion stops redirect (404).
            return res.status(404).send('TinyLink Not Found');
        }

        // 3. Redirect works and increments click count.
        // Perform the HTTP 302 redirect
        res.redirect(302, updatedLink.targetURL);

    } catch (error) {
        console.error(`Error during redirect for code ${code}:`, error);
        res.status(500).send('Server Error');
    }
});

app.use(express.static(path.join(__dirname,"./client/dist")));

app.get(/.*/, (_, res) => {
  res.sendFile(path.join(__dirname, "./client/dist/index.html"), (err) => {
    if (err) res.status(500).send(err);
  });
});

// --- Server Start ---
app.listen(PORT, () => {
    console.log(`Backend server running on Port: ${PORT}`);
});