const { PermissionsBitField } = require("discord.js");

module.exports = async function addAutoReact(interaction) {
    const targetChannel = interaction.options.getChannel("channel");
    const emoji = interaction.options.getString("emoji");
    const type = interaction.options.getString("type");
    const tabel = require("../../models/auto_react");


    if (!interaction.member.permissions.has(PermissionsBitField.Flags.Administrator)) {
        await interaction.reply({
            content: "Anda tidak memiliki izin untuk menggunakan perintah ini.",
            ephemeral: true,
        });
        return;
    }

    let alreadyExists = await tabel.findOne({
        where: { channel_id: targetChannel.id, emoji: emoji, Type: type }
    });

    if (alreadyExists) {
        //delete the existing entry
        await tabel.destroy({
            where: { channel_id: targetChannel.id, emoji: emoji, Type: type }
        });
        await interaction.reply({
            content: `Auto react untuk channel ${targetChannel} dengan emoji ${emoji} bertipe ${type} telah dihapus.`,
            ephemeral: true,
        });
    }else{
        //create a new entry
        await tabel.create({ channel_id: targetChannel.id, emoji: emoji, Type: type });
        await interaction.reply({
            content: `Auto react untuk channel ${targetChannel} dengan emoji ${emoji} bertipe ${type} telah ditambahkan.`,
            ephemeral: true,
        });
    }
}
