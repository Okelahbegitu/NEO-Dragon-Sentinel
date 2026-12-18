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
        {
            name: 'type',
            description: 'Pilih tipe auto react.',
            type: 3,
            required: true,
            choices: [
                {
                    name: 'everything',
                    value: 'everything',
                },
                {
                    name: 'media',
                    value: 'media',
                },
                {
                    name: 'link',
                    value: 'link',
                },
                {
                    name: 'text',
                    value: 'text',
                },
            ],

        }
    ],
    async execute(interaction) {
        await cmd(interaction);
    }
};