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

module.exports = {
    name: Events.MessageReactionAdd,

    async execute(reaction, user) {
        const channel = reaction.message.channelId

        if (user.bot || blacklist_channel.includes(channel)) {
            return
        }

        const [data, isCreated] = await tabel.findOrCreate({
            where: {
                username_id: user.id
            },
            defaults: {
                username_id: user.id
            }
        });

        data.total_reactions++;

        if (data.total_reactions >= 1) {
            await addAchievement(user.id, 11, reaction.client)
        }
        if (data.total_reactions >= 10) {
            await addAchievement(user.id, 12, reaction.client)
        }
        if (data.total_reactions >= 32) {
            await addAchievement(user.id, 13, reaction.client)
        }
        if (data.total_reactions >= 100) {
            await addAchievement(user.id, 14, reaction.client)
        }
        if (data.total_reactions >= 256) {
            await addAchievement(user.id, 15, reaction.client)
        }


        await data.save();
    }
};