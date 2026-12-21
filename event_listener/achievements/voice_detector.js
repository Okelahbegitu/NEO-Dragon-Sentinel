const { Events } = require('discord.js');
const tabel = require('../../models/user_stat_tb');
const addAchievement = require('../../function/add_achievement');

const blacklist_channel = [
    '901078702476103791',
    '1484278296266014870',
    '901086791451426886',
    '1500757795685798061',
    '1583103076632363008'
];

const intervals = new Map();

module.exports = {
    name: Events.VoiceStateUpdate,

    async execute(oldState, newState) {
        const user = newState.member?.user;

        if (!user || user.bot) return;

        const client = newState.client;
        const guild = newState.guild;

        const userId = user.id;

        // Cek apakah user masih berada di channel yang sama
        if (oldState.channelId === newState.channelId) return;

        // Hentikan interval jika user keluar dari voice
        if (!newState.channelId) {
            clearInterval(intervals.get(userId));
            intervals.delete(userId);
            return;
        }

        // Cek blacklist
        if (blacklist_channel.includes(newState.channelId)) {
            clearInterval(intervals.get(userId));
            intervals.delete(userId);
            return;
        }

        // Cegah interval duplikat
        if (intervals.has(userId)) return;

        const interval = setInterval(async () => {
            try {
                const currentState = guild.voiceStates.cache.get(userId);

                // User sudah tidak berada di voice
                if (!currentState?.channelId) {
                    clearInterval(intervals.get(userId));
                    intervals.delete(userId);
                    return;
                }

                // User masuk ke channel blacklist
                if (blacklist_channel.includes(currentState.channelId)) {
                    clearInterval(intervals.get(userId));
                    intervals.delete(userId);
                    return;
                }

                const [data] = await tabel.findOrCreate({
                    where: {
                        username_id: userId
                    },
                    defaults: {
                        username_id: userId
                    }
                });

                data.total_voice_seconds += 60;

                await data.save();

                // Achievement
                if (data.total_voice_seconds >= 60 * 60 * 24) {
                    await addAchievement(userId, 10, client);
                }

                if (data.total_voice_seconds >= 60 * 60 * 6) {
                    await addAchievement(userId, 9, client);
                }

                if (data.total_voice_seconds >= 60 * 60) {
                    await addAchievement(userId, 8, client);
                }

                if (data.total_voice_seconds >= 60 * 30) {
                    await addAchievement(userId, 7, client);
                }

                if (data.total_voice_seconds >= 60 * 10) {
                    await addAchievement(userId, 6, client);
                }

            } catch (error) {
                console.error('Voice achievement error:', error);
            }

        }, 1000 * 60);

        intervals.set(userId, interval);
    }
};