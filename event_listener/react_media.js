const tabel = require("../models/auto_react");
const { Events } = require("discord.js");
module.exports = {
    name: Events.MessageCreate,
    async execute(message) {
        let data = await tabel.findAll({ where: { channel_id: message.channel.id } });

        if (data.length > 0) {
            for (let i = 0; i < data.length; i++) {
                let emoji = data[i].emoji;
                try {
                    await message.react(emoji);
                } catch (error) {
                    console.error(`Gagal menambahkan reaksi ${emoji} pada pesan:`, error);
                }
            }
        }
    }
}