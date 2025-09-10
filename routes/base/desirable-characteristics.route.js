// routes/base/Department.route.js

const { authJwt } = require("../../middlewares");
const { DesirableCharacteristicsController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/desirable-characteristics/getDesirableCharacteristicsBy', authJwt.verifyToken, DesirableCharacteristicsController.getDesirableCharacteristicsBy);
    app.post('/desirable-characteristics/getDesirableCharacteristicsById', authJwt.verifyToken, DesirableCharacteristicsController.getDesirableCharacteristicsById);
    app.post('/desirable-characteristics/insertDesirableCharacteristics',authJwt.verifyToken,  DesirableCharacteristicsController.insertDesirableCharacteristics);
    app.post('/desirable-characteristics/updateDesirableCharacteristicsById', authJwt.verifyToken, DesirableCharacteristicsController.updateDesirableCharacteristicsById);
    app.post('/desirable-characteristics/deleteDesirableCharacteristicsById', authJwt.verifyToken, DesirableCharacteristicsController.deleteDesirableCharacteristicsById);
    app.post('/desirable-characteristics/getDesirableCharacteristicsWithBehaviorBy', authJwt.verifyToken, DesirableCharacteristicsController.getDesirableCharacteristicsWithBehaviorBy);
    app.post('/desirable-characteristics/deleteDesirableCharacteristicsWithBehavior', authJwt.verifyToken, DesirableCharacteristicsController.deleteDesirableCharacteristicsWithBehavior);

    
    // ... Add more routes as needed
};
