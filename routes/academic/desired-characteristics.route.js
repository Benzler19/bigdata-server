// routes/base/ability-to-study.route.js

const { authJwt } = require("../../middlewares");
const {DesiredCharacteristicsController} = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/desired-characteristics/getDesiredCharacteristicsBy', authJwt.verifyToken, DesiredCharacteristicsController.getDesiredCharacteristicsBy);
    app.post('/desired-characteristics/getDesiredCharacteristicsById', authJwt.verifyToken, DesiredCharacteristicsController.getDesiredCharacteristicsById);
    app.post('/desired-characteristics/insertDesiredCharacteristics', authJwt.verifyToken, DesiredCharacteristicsController.insertDesiredCharacteristics);
    app.post('/desired-characteristics/updateDesiredCharacteristicsById', authJwt.verifyToken, DesiredCharacteristicsController.updateDesiredCharacteristicsById);
    // ... Add more routes as needed
};
