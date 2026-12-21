const fs = require('fs');
const path = require('path');
const { AttachmentBuilder } = require('discord.js');
const userAchievementsTb = require('../models/user_achievements_tb');
const addxp = require('./add_xp');
const anchievementTb = require('../models/achievements_tb');
const achievementImagesPath = path.join(
    __dirname, '..', 'assets', 'achievements', 'card'
);

async function addAchievement(user, id, client) {
    try {


        const achievement = await anchievementTb.findOne({ where: { id_achievement: id } });
        if (!achievement) {
            throw new Error(`Achievement with id ${id} not found`);
        }

        const [data, created] = await userAchievementsTb.findOrCreate({
            where: {
                username_id: user,
                achievement_id: id
            },
            defaults: {
                username_id: user,
                achievement_id: id
            }
        });
        //check is already has achievement, if yes then return
        if (!created) {
            console.log(`[addAchievement] User ${user} already has achievement ${id}`);
            return { data, created };
        }



        const discordUser = await client.users.fetch(user);
        await addxp(discordUser, achievement.xp_reward, client, true);

        if (created) {
            const prefix = `${String(id).padStart(2, '0')}-`;

            const imageName = fs.readdirSync(achievementImagesPath).find(
                file => file.startsWith(prefix) &&
                    path.extname(file).toLowerCase() === '.png'
            );

            if (!imageName) {
                throw new Error(`Image for achievement ${id} not found`);
            }

            const imagePath = path.join(achievementImagesPath, imageName);

            const channel = await client.channels.fetch(
                '1033321345037123604'
            );

            if (!channel?.isSendable()) {
                throw new Error('Notification channel unavailable');
            }

            await channel.send({
                content: `<@${user}> mendapatkan achievement baru dan mendapatkan ${achievement.xp_reward} XP!`,
                files: [new AttachmentBuilder(imagePath)]
            });
        }

        return { data, created };

    } catch (error) {
        console.error(error);
        return null;
    }
}

module.exports = addAchievement;