async function getChannel(req, res) {
    try {
        const { guildId } = req.params;
        client.guilds.fetch(guildId).then(guild => {
            const channels = guild.channels.cache.filter(channel => channel.type === 0).map(channel => ({
                id: channel.id,
                name: channel.name,
            }));
            return res.json(channels);
        }
        )
    } catch (error) {
        return res.status(500).json({
            error: error.message,
        });
    }
}

module.exports = getChannel;