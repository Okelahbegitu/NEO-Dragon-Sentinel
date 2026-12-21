const { Events } = require('discord.js');
const tabel = require('../../models/user_stat_tb');
const { where } = require('sequelize');
const addAchievement = require('../../function/add_achievement')


const blacklist_channel = [
    //'901078702476103791',
    '1484278296266014870',
    '901086791451426886',
    //'1500757795685798061',
    '1583103076632363008'
]

module.exports = {
    name: Events.MessageCreate,

    async execute(message) {
        const channel = message.channelId
        const user = message.author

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

        data.total_messages++;

        if (data.total_messages >= 1 && channel == '901075392746643536'*/) {
            await addAchievement(user.id, 1, message.client)
        }
        if (data.total_messages >= 10) {
            await addAchievement(user.id, 2, message.client)
        }
        if (data.total_messages >= 64) {
            await addAchievement(user.id, 3, message.client)
        }
        if (data.total_messages >= 512) {
            await addAchievement(user.id, 4, message.client)
        }
        if (data.total_messages >= 1728) {
            await addAchievement(user.id, 5, message.client)
        }


        await data.save();
    }
};