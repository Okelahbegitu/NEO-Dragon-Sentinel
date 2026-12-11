const express = require('express');

const youtubeController =
    require('../controllers/youtubeController');

const TrakterController =
    require('../controllers/trakterController');

const router = express.Router();

// YouTube WebSub Verification
router.get(
    '/youtube',
    youtubeController.verifyYoutube
);

// YouTube WebSub Notification
router.post(
    '/youtube',
    express.raw({
        type: 'application/atom+xml'
    }),
    youtubeController.handleYoutube
);

//Trakter Donation
router.post('/trakter', TrakterController.handleTrakter); //temp function

module.exports = router;