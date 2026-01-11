const { Blockchain } = require('./blockchain');

// Singleton instance of the blockchain for the process lifecycle.
// In a real app, this would be persisted to disk (SQLite/LevelDB).
const ledger = new Blockchain();

module.exports = { ledger };
