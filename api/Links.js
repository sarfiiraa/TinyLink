const express = require('express');
const Link = require('../models/Link');
const { generateRandomCode, isValidCode } = require('../utils/codeGenerator');
const validUrl = require('valid-url');

const router = express.Router();

/**
 * POST /api/links - Create a link
 */
router.post('/', async (req, res) => {
    const { targetURL, customCode } = req.body;

    // 1. Validate URL
    if (!validUrl.isUri(targetURL)) {
        return res.status(400).json({ error: 'Invalid URL provided.' });
    }

    let shortCode = customCode;

    if (customCode) {
        // 2. Validate custom code format
        if (!isValidCode(customCode)) {
            return res.status(400).json({ 
                error: 'Custom code must be 6-8 alphanumeric characters.' 
            });
        }
        
        // 3. Check for uniqueness (Automated Test 2: duplicate codes return 409)
        const existingLink = await Link.findOne({ shortCode });
        if (existingLink) {
            return res.status(409).json({ error: 'This custom code is already in use.' });
        }
    } else {
        // 4. Generate a unique random code
        let isUnique = false;
        let attempts = 0;
        
        while (!isUnique && attempts < 10) {
            shortCode = generateRandomCode();
            const existing = await Link.findOne({ shortCode });
            if (!existing) {
                isUnique = true;
            }
            attempts++;
        }

        if (!isUnique) {
             return res.status(500).json({ error: 'Failed to generate unique code.' });
        }
    }

    try {
        // 5. Save the new link
        const newLink = new Link({
            shortCode,
            targetURL,
        });

        await newLink.save();
        
        // Return the created link (201 Created)
        res.status(201).json(newLink); 

    } catch (error) {
        console.error('Link creation error:', error);
        res.status(500).json({ error: 'Server error during link creation.' });
    }
});


/**
 * GET /api/links - List all links
 */
router.get('/', async (req, res) => {
    try {
        // Find all links, sort by creation date descending
        const links = await Link.find().sort({ createdAt: -1 });
        res.json(links);
    } catch (error) {
        console.error('List links error:', error);
        res.status(500).json({ error: 'Failed to retrieve links.' });
    }
});

/**
 * GET /api/links/:code - Stats for one code
 */
router.get('/:code', async (req, res) => {
    const code = req.params.code;
    try {
        const link = await Link.findOne({ shortCode: code });

        if (!link) {
            return res.status(404).json({ error: 'Link not found.' });
        }
        res.json(link);
    } catch (error) {
        console.error(`Stats error for code ${code}:`, error);
        res.status(500).json({ error: 'Failed to retrieve link stats.' });
    }
});

/**
 * DELETE /api/links/:code - Delete link
 */
router.delete('/:code', async (req, res) => {
    const code = req.params.code;
    try {
        const result = await Link.deleteOne({ shortCode: code });

        if (result.deletedCount === 0) {
            return res.status(404).json({ error: 'Link not found for deletion.' });
        }
        
        // Automated Test 4: Deletion stops redirect (404) (handled by the main server route)
        res.status(204).send(); // 204 No Content for successful deletion
    } catch (error) {
        console.error(`Delete error for code ${code}:`, error);
        res.status(500).json({ error: 'Failed to delete link.' });
    }
});

module.exports = router;