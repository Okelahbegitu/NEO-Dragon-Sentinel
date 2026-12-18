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
                    let type = data[i].Type;
                    const hasLink = /https?:\/\/\S+/i.test(message.content);
                    const hasMedia = message.attachments.size > 0
                        || message.stickers.size > 0
                        || message.embeds.length > 0;

                    if (type === "everything") {
                        await message.react(emoji);
                        continue;
                    } else if (type === "media") {
                        if (hasMedia) {
                            await message.react(emoji);
                        }
                        continue;
                    } else if (type === "link") {
                        if (hasLink) {
                            await message.react(emoji);
                        }
                        continue;
                    } else if (type === "text") {
                        if (!hasLink && !hasMedia && message.content.trim().length > 0) {
                            await message.react(emoji);
                        }
                        continue;
                    }

                } catch (error) {
                    console.error(`Gagal menambahkan reaksi ${emoji} pada pesan:`, error);
                }
            }
        }
    }
}