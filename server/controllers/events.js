const { ledger } = require('../ledger/store');
const { Block } = require('../ledger/blockchain');

// Smart Contract / Validation Logic
const VALID_REGIONS = {
    // Example: A box around a growing region in India (approx lat/long)
    // For PoC, we valid if lat is between 10-35 and long 68-97 (India broad bounds)
    minLat: 8.0, maxLat: 37.0,
    minLong: 68.0, maxLong: 98.0
};

const validateGeoLocation = (lat, long) => {
    return lat >= VALID_REGIONS.minLat && lat <= VALID_REGIONS.maxLat &&
        long >= VALID_REGIONS.minLong && long <= VALID_REGIONS.maxLong;
};

const validateQuality = (type, metrics) => {
    if (type === 'Ashwagandha') {
        // Example: Moisture < 10%
        if (metrics.moisture > 10) return false;
    }
    return true;
};

// Controllers

exports.recordCollectionEvent = (req, res) => {
    const { collectorId, timestamp, species, location, metadata } = req.body;

    // SC Rule 1: Geo-fencing
    if (!validateGeoLocation(location.latitude, location.longitude)) {
        return res.status(400).json({ error: "Rejection: Harvest location outside authorized zone." });
    }

    const eventData = {
        type: 'COLLECTION',
        id: `COL-${Date.now()}`, // Simple ID generation
        collectorId,
        species,
        location,
        timestamp,
        metadata
    };

    const newBlock = new Block(Date.now(), eventData);
    ledger.addBlock(newBlock);

    res.json({ message: "Collection Event Recorded", block: newBlock });
};

exports.recordProcessingStep = (req, res) => {
    const { processorId, inputBatchIds, processType, metadata } = req.body;

    // Logic: Ensure input batches exist? For PoC, skip deep verify.

    const eventData = {
        type: 'PROCESSING',
        id: `PROC-${Date.now()}`,
        processorId,
        inputBatchIds,
        processType,
        metadata,
        timestamp: Date.now()
    };

    const newBlock = new Block(Date.now(), eventData);
    ledger.addBlock(newBlock);

    res.json({ message: "Processing Step Recorded", block: newBlock });
};

exports.recordQualityTest = (req, res) => {
    const { labId, batchId, testType, results } = req.body;

    // SC Rule 2: Quality Gates
    // e.g. if results.pesticide > 0, flag it.
    // Here we just record the result, but "Passed" boolean could be part of data.
    const passed = validateQuality('Ashwagandha', results); // simplified

    const eventData = {
        type: 'QUALITY',
        id: `TEST-${Date.now()}`,
        labId,
        batchId,
        testType,
        results,
        passed,
        timestamp: Date.now()
    };

    // If failed, we arguably still record it but mark as REJECTED.
    // Or we reject the transaction? A ledger should record failures too often.
    // Let's record it.

    const newBlock = new Block(Date.now(), eventData);
    ledger.addBlock(newBlock);

    res.json({ message: "Quality Test Recorded", block: newBlock, passed });
};

exports.getChain = (req, res) => {
    res.json(ledger.getChain());
};

exports.getTrace = (req, res) => {
    const { batchId } = req.params;
    // Simple scan for now. 
    // In a real graph, we'd traverse up from the final product batch ID 
    // to find constituent processing steps and original collection events.
    // For this PoC, we will return the whole chain or filter by simple ID match if IDs propagate.

    // Let's assume the batchId passed is the FINAL product ID.
    // And we filter everything relevant.
    // Since we don't have a graph db, we just dump the chain for the demo or search.

    // Better: Filter by 'batchId' or 'id' present in the block data.
    // This is simple "tag" search.

    const fullChain = ledger.getChain();
    // Filter blocks that reference this ID or are parents of it? 
    // Too complex for 1 file. Return full chain for UI to parse or simple filter.

    res.json(fullChain);
};
