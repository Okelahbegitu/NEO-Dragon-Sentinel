const cirmenote = require('../../../models/crime_note_members_tb');

function check(req , res, method) {
    if (!req.params.guildId) {
        return res.status(400).json({
            error: 'guildId is required',
        });
    }

    if (!req.params.userId) {
        return res.status(400).json({
            error: 'userId is required',
        });
    }
    if (req.method !== method) {
        return res.status(405).json({
            error: 'Method not allowed',
        });
    }


}

async function getCrimeNote(req, res) {
    check(req, res, 'GET');

    const userId= req.params.id;
    try {
        const crimeNote = await cirmenote.findOne({
            where: {
                user_id: userId,
            },
        });
    } catch (error) {
        return res.status(500).json({
            error: error.message,
        });
    }
}

async function setExpiredCrimeNote(req, res) {
    check(req, res);

    let userId = req.body.userId;
    let noteId = req.body.noteId;

    try {
        const crimeNote = await cirmenote.findOne({
            where: {
                user_id: userId,
                id_note: noteId,
            },
        });
        if (!crimeNote) {
            return res.status(404).json({
                error: 'Crime note not found',
            });
        }

        crimeNote.status = 'expired';
        await crimeNote.save();

        return res.json({
            message: 'Crime note expired successfully',
        });

    } catch (error) {
        return res.status(500).json({
            error: error.message,
        });
    }

}

module.exports = {
    getCrimeNote,
    setExpiredCrimeNote
};