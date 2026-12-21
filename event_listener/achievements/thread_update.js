const { Events } = require('discord.js');
const tabel = require('../../models/user_stat_tb');
const addAchievement = require('../../function/add_achievement')



module.exports = {
    name: Events.MessageCreate,

    async execute(message) {
        const channel = message.channel
        const user = message.author

        if (user.bot || !channel.isThread() || !channel.ownerId) {
            return
        }

        const messages = await channel.messages.fetch({ limit: 100 });
        let totalMessagesNotAuthor = 0;
        messages.forEach(msg => {
            if (msg.author.id !== user.id) {
                totalMessagesNotAuthor++;
            }
        })

        if(totalMessagesNotAuthor < 10){
            return
        }


        const [data] = await tabel.findOrCreate({
            where: {
                username_id: channel.ownerId
            },
            defaults: {
                username_id: channel.ownerId
            }
        });

        data.total_threads++;

        if (data.total_reactions >= 1) {
            await addAchievement(user.id, 16, message.client)
        }
        if (data.total_reactions >= 3) {
            await addAchievement(user.id, 17, message.client)
        }
        if (data.total_reactions >= 5) {
            await addAchievement(user.id, 18, message.client)
        }
        if (data.total_reactions >= 10) {
            await addAchievement(user.id, 19, message.client)
        }
        if (data.total_reactions >= 20) {
            await addAchievement(user.id, 17, message.client)
        }


        await data.save();
    }
};