
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'xp_quota.json');

const xpQuota = new Map();

function loadQuota() {
    if (!fs.existsSync(filePath)) {
        return;
    }

    try {
        const data = JSON.parse(
            fs.readFileSync(filePath, 'utf8')
        );

        for (const [userId, quota] of Object.entries(data)) {
            xpQuota.set(userId, quota);
        }

        console.log(`[XP] Loaded ${xpQuota.size} quota records.`);
    } catch (error) {
        console.error('[XP] Failed to load quota:', error);
    }
}

function saveQuota() {
    try {
        const data = Object.fromEntries(xpQuota);

        fs.writeFileSync(
            filePath,
            JSON.stringify(data, null, 4)
        );

        console.log('[XP] Quota data saved.');
    } catch (error) {
        console.error('[XP] Failed to save quota:', error);
    }
}

module.exports = {
    xpQuota,
    loadQuota,
    saveQuota
};
