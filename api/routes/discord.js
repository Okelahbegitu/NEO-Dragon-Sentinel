const express = require('express');
const client = require('../../index');
const router = express.Router();
const memberDiscord = require('./member');
const channelDiscord = require('./channel');
const crimeNoteDiscord = require('./crimenote');


router.get('/guilds/:guildId/members/:userId', memberDiscord);

router.get('/guilds/:guildId/channels?type=text', channelDiscord)

router.get('/guilds/:guildId/crimenote/:userId', crimeNoteDiscord.getCrimeNote)

router.put('/guilds/:guildId/crimenote/expired', crimeNoteDiscord.setExpiredCrimeNote)

module.exports = router;