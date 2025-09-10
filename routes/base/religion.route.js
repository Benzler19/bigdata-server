// routes/base/Religion.route.js

const { authJwt } = require("../../middlewares");
const { ReligionController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/religion/getReligionBy',authJwt.verifyToken, ReligionController.getReligionBy);
    app.post('/religion/getReligionById',authJwt.verifyToken, ReligionController.getReligionById);
    app.post('/religion/insertReligion', authJwt.verifyToken, ReligionController.insertReligion);
    app.post('/religion/updateReligionById', authJwt.verifyToken, ReligionController.updateReligionById);
    app.post('/religion/deleteReligionById', authJwt.verifyToken, ReligionController.deleteReligionById);
    // ... Add more routes as needed
};
