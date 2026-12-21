const { Events } = require('discord.js');
const tabel = require('../../models/user_stat_tb');
const { where } = require('sequelize');
const addAchievement = require('../../function/add_achievement')

const blacklist_channel = [
    '901078702476103791',
    '1484278296266014870',
    '901086791451426886',
    '1500757795685798061',
    '1583103076632363008'
]
let achievementInterval = null;
function ensureVoice(client) {
    if(achievementInterval) return;

    client.on(Events.VoiceStateUpdate, async (oldState, newState) => {
        const user = newState.member?.user
        if (!user || user.bot) return

        achievementInterval = setInterval(async () => {
            if (oldState.channelId === newState.channelId) {
                return
            }
            if(blacklist_channel.includes(oldState.channelId) || blacklist_channel.includes(newState.channelId)){
                return
            }


            const [data, isCreated] = await tabel.findOrCreate({
                where: {
                    username_id: user.id,
                },
                defaults: {
                    username_id: user.id,
                }
            });


            data.total_voice_seconds += 1000 * 60 // 1 menit;


            if(data.total_voice_seconds >= 1000 * 60 * 60 * 24){ // 24 jam
                await addAchievement(user.id, 10, client)
            }
            if(data.total_voice_seconds >= 1000 * 60 * 60 * 6){ // 6 jam
                await addAchievement(user.id, 9, client)
            }
            if(data.total_voice_seconds >= 1000 * 60 * 60 * 1){ // 1 jam
                await addAchievement(user.id, 8, client)
            }
            if(data.total_voice_seconds >= 1000 * 60 * 30){ // 30 menit
                await addAchievement(user.id, 7, client)
            }
            if(data.total_voice_seconds >= 1000 * 60 * 10){ // 10 menit
                await addAchievement(user.id, 6, client)
            }
        },
        1000 * 60) // 1 menit

    })
}


module.exports = {
    name: Events.VoiceStateUpdate,

    async execute(oldState, newState) {
        const user = newState.member?.user
        if (!user || user.bot) {
            return
        }

        if (oldState.channelId === newState.channelId) {
            return
        }
        if(blacklist_channel.includes(oldState.channelId) || blacklist_channel.includes(newState.channelId)){
            return
        }


        const [data, isCreated] = await tabel.findOrCreate({
            where: {
                username_id: user.id,
            },
            defaults: {
                username_id: user.id,
            }
        });
    }
        
};