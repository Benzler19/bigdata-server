// routes/base/AnnounceOfBec.route.js

const { authJwt } = require("../../middlewares");
const { AnnounceOfBecController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions
    app.post('/announce-of-bec/getAnnounceOfBecBy', authJwt.verifyToken, AnnounceOfBecController.getAnnounceOfBecBy);
    app.post('/announce-of-bec/getAnnounceOfBecById', authJwt.verifyToken, AnnounceOfBecController.getAnnounceOfBecById);
    app.post('/announce-of-bec/insertAnnounceOfBec', authJwt.verifyToken, AnnounceOfBecController.insertAnnounceOfBec);
    app.post('/announce-of-bec/updateAnnounceOfBecById', authJwt.verifyToken, AnnounceOfBecController.updateAnnounceOfBecById);
    app.post('/announce-of-bec/deleteAnnounceOfBecById', authJwt.verifyToken, AnnounceOfBecController.deleteAnnounceOfBecById);
    // ... Add more routes as needed
};
