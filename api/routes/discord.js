const express = require('express');
const client = require('../../index');
const router = express.Router();
const memberDiscord = require('./discord/member');
const channelDiscord = require('./discord/channel');
const crimeNoteDiscord = require('./discord/crimenote');


router.get('/guilds/:guildId/members/:userId', memberDiscord);

router.get('/guilds/:guildId/channels', channelDiscord)

router.get('/guilds/:guildId/crimenote/:userId', crimeNoteDiscord.getCrimeNote)

router.put('/guilds/:guildId/crimenote/expired', crimeNoteDiscord.setExpiredCrimeNote)

module.exports = router;