const client = require('../../../index');

module.exports = async function member(req, res) {
    try {
        const { guildId, userId } = req.params;

        if (!client.isReady() || !client.token) {
            return res.status(503).json({ error: 'Bot belum login.' });
        }

        const guild = await client.guilds.fetch(guildId);
        const member = await guild.members.fetch(userId);

        return res.json({
            id: member.id,
            username: member.user.username,
            globalName: member.user.globalName,
            tag: member.user.tag,
            bot: member.user.bot,
            displayName: member.displayName,
            roles: member.roles.cache.map(role => ({
                id: role.id,
                name: role.name,
            })),
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};