const RNG = require('../function/RNG.js').RNG;

module.exports = {
    name: 'messageCreate',
    async execute(message) {

        let whitelistChannel = [
            '901086791451426886' //backroom
        ]

        let kindP = [
            'p',
            'P',
            '𝗉',
            '𝘱',
            '𝙥',
            '𝓹',
        ]

        let endMessage = [
            'BERANGKAS',
            'MASUK BERANGKAS',
            'GET OUT',
            'this is not blackberry twin :wilted_rose: :v: ',
            'https://klipy.com/gifs/ltg',
            'https://tenor.com/view/ltg-mods-ltg-mods-low-tier-god-family-gif-13032182972393607348'

        ]

        let timeoutDuration = 5000

        let rngPercent = RNG(0, 100)


        let isWhitelistChannel = whitelistChannel.includes(message.channel.id);
        let normalizedContent = message.content
            .normalize('NFKC')
            .trim()
            .toLowerCase()
            .replace(/\u0440/g, 'p');
        let isKindP = kindP.includes(normalizedContent);


        if (message.author.bot) return;
        if (isKindP && !isWhitelistChannel) {

            //timeout and delete message
            let author = message.author;

            if (rngPercent <= 10) {
                await message.reply({
                    content: `**${author.username}**, ${endMessage[RNG(0, endMessage.length - 1)]}`,
                });
            }   

            try {
                await message.delete();
            } catch (err) {
                console.log(err)
            }
            try {
                await message.member.timeout(timeoutDuration, 'Dari beberapa kombinasi huruf yang ada, kamu hanya cuman ketik "P"')
            } catch (err) {
                console.log(err)
            }





        }
    }
}