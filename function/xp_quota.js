
const { xpQuota } = require('../tempdata/xp_quota_storage');

const HOURLY_LIMIT = 300;
const DAILY_LIMIT = 1000;

function getWitDate() {
    return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).format(new Date());
}

function addXpQuota(userId, amount) {
    const now = Date.now();
    const today = getWitDate();

    let quota = xpQuota.get(userId);

    if (!quota) {
        quota = {
            hourlyXp: 0,
            hourlyResetAt: 0,
            dailyXp: 0,
            dailyDate: today
        };
    }

    // Reset kuota per jam.
    if (now >= quota.hourlyResetAt) {
        quota.hourlyXp = 0;
        quota.hourlyResetAt = now + 3600000;
    }

    // Reset kuota harian.
    if (quota.dailyDate !== today) {
        quota.dailyXp = 0;
        quota.dailyDate = today;
    }

    const available = Math.max(0, Math.min(
        HOURLY_LIMIT - quota.hourlyXp,
        DAILY_LIMIT - quota.dailyXp
    ));

    const gained = Math.min(amount, available);

    quota.hourlyXp += gained;
    quota.dailyXp += gained;

    xpQuota.set(userId, quota);

    return {
        gained,
        hourlyXp: quota.hourlyXp,
        dailyXp: quota.dailyXp,
        remainingHourly: HOURLY_LIMIT - quota.hourlyXp,
        remainingDaily: DAILY_LIMIT - quota.dailyXp
    };
}

module.exports = addXpQuota;
