const donation_notif = require('../../function/donation_notif');
const client = require('../../index');
const token = require('../../config/env').TRAKTEER_WEBTOKEN;
 async function handleTrakter(req, res) {



    console.log('=== TRAKTER DONATION RECEIVED ===');

        console.log("=== WEBHOOK HEADERS ===");
    console.log(req.headers);

    console.log("=== WEBHOOK BODY ===");
    console.log(req.body);
    const { body } = req;

    if(req.headers['x-webhook-token'] !== token) {
        console.warn('Invalid Trakter token:', req.headers['x-webhook-token']);
        return res.status(403).send('Forbidden');
    }

    console.log('Body:', body)

    
    donation_notif(body, client);
    return res.status(200).send('OK');
}


module.exports = {
    handleTrakter
};