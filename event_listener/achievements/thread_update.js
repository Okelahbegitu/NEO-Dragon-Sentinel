const { Events } = require('discord.js');
const tabel = require('../../models/user_stat_tb');
const countedThread = require('../../models/counted_thread_tb');
const addAchievement = require('../../function/add_achievement')

const blacklistParentIds = [
    '1144100227247259730', //forum
    '901086791451426886', //yaping chat
    '901078702476103791', //bot commands
    '1579871086236016741', //story
    '1501863119838773309' // creative

]

module.exports = {
    name: Events.MessageCreate,

    async execute(message) {
        const channel = message.channel
        const user = message.author

        if (user.bot || !channel.isThread() || !channel.ownerId) {
            return
        }


        if(blacklistParentIds.includes(channel.parentId)){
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


        const totalThreads = await tabel.sequelize.transaction(async transaction => {
            const [, created] = await countedThread.findOrCreate({
                where: {
                    thread_id: channel.id
                },
                defaults: {
                    thread_id: channel.id,
                    owner_id: channel.ownerId
                },
                transaction
            });

            if (!created) {
                return null;
            }

            const [data] = await tabel.findOrCreate({
                where: {
                    username_id: channel.ownerId
                },
                defaults: {
                    username_id: channel.ownerId
                },
                transaction
            });

            data.total_threads++;
            await data.save({ transaction });
            return data.total_threads;
        });

        if (totalThreads === null) {
            return;
        }

        if (totalThreads >= 1) {
            await addAchievement(user.id, 16, message.client)
        }
        if (totalThreads >= 3) {
            await addAchievement(user.id, 17, message.client)
        }
        if (totalThreads >= 5) {
            await addAchievement(user.id, 18, message.client)
        }
        if (totalThreads >= 10) {
            await addAchievement(user.id, 19, message.client)
        }
        if (totalThreads >= 20) {
            await addAchievement(user.id, 17, message.client)
        }
    }
};