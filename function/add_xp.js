const level_tb = require("../models/level_tb");
const addXpQuota = require('./xp_quota');
const limitGainXpHour = 300 ;
const limitGainXpDay = 1000 ;




async function add_xp(userOrMember, gain_xp, client = null, ignoreLimit = false) {
    try {
        const user = userOrMember.user ?? userOrMember;
        const member = userOrMember.roles ? userOrMember : null;

        let xp_quota_result = addXpQuota(user.id, gain_xp);

        if(!ignoreLimit){
            if(xp_quota_result.gained < gain_xp){
                console.log(`[add_xp] User ${user.id} reached XP gain limit. Gained: ${xp_quota_result.gained}, Attempted: ${gain_xp}`);
                gain_xp = xp_quota_result.gained;
            }
        }


        const [user_level_data] = await level_tb.findOrCreate({ where: { username_id: user.id }, defaults: { username_id: user.id, level: 1, xp: 0 } });
        const previousLevel = user_level_data.level;
        user_level_data.xp += gain_xp;
        /*
        if (member) {
        // add role for double check is already has role

            for (const reward of levelRewards) {
                if (user_level_data.level >= reward.level && !member.roles.cache.has(reward.roleId)) {
                    console.log(`[add_xp] trying to add role ${reward.roleId} to ${user.id} at level ${user_level_data.level}`);
                    await member.roles.add(reward.roleId).catch(() => null);
                }
            }
            // remove role for double check is already has role
            for (const reward of levelRewards) {
                if (user_level_data.level < reward.level && member.roles.cache.has(reward.roleId)) {
                    console.log(`[add_xp] trying to remove role ${reward.roleId} from ${user.id} at level ${user_level_data.level}`);
                    await member.roles.remove(reward.roleId).catch(() => null);
                }
            }
        }
        */



        let levelUps = 0;

        let max_xp = 10 * user_level_data.level * (user_level_data.level + 9);

        if (gain_xp > 0) {
            while (user_level_data.xp >= max_xp) {
                user_level_data.xp -= max_xp;
                user_level_data.level++;
                levelUps += 1;
                max_xp = 10 * user_level_data.level * (user_level_data.level + 9);

            }
        } else if (gain_xp < 0) {
            while (user_level_data.xp < 0 && user_level_data.level > 1) {
                user_level_data.level--;
                max_xp = 10 * user_level_data.level * (user_level_data.level + 9);
                user_level_data.xp += max_xp;


                if (member) {
                    for (const reward of levelRewards) {
                        if (user_level_data.level < reward.level) {
                            console.log(`[add_xp] trying to remove role ${reward.roleId} from ${user.id} at level ${user_level_data.level}`);
                            await member.roles.remove(reward.roleId).catch(() => null);
                        }
                    }
                }

            }
            if (user_level_data.xp < 0) {
                user_level_data.xp = 0;
            }


        }


        await user_level_data.save();

        if (client && levelUps > 0) {
            client.channels.fetch("1033321345037123604").then((channel) => {
                if (!channel?.send) return;

                channel.send(`🎉 <@${user.id}> naik level ${user_level_data.level}!`);
            }).catch((err) => {
                console.error("Error fetching channel for level up announcement:", err);
            });
        }

        return {
            user_level_data,
            leveledUp: levelUps > 0,
            levelUps,
            previousLevel,
        };
    } catch (error) {
        console.error("Error adding XP:", error);
        return null;
    }
}

module.exports = add_xp;