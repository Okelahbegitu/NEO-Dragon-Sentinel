const cmd = require('./auto_react/add_remove_auto_react');

module.exports = {
    name: 'auto_react',
    description: 'Menambahkan atau menghapus auto react pada channel tertentu.',
    options: [
        {
            name: 'channel',
            description: 'Pilih channel untuk auto react.',
            type: 7,
            required: true,
        },
        {
            name: 'emoji',
            description: 'Masukkan emoji untuk auto react.',
            type: 3,
            required: true,
        },
    ],
    async execute(interaction) {
        await cmd(interaction);
    }
};