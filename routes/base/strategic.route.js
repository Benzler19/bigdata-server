const { authJwt } = require("../../middlewares");
const { StrategicController } = require('../../controllers');

module.exports = function (app) {
    app.post('/strategic/getStrategicBy', authJwt.verifyToken, StrategicController.getStrategicBy);
    app.post('/strategic/getStrategicById', authJwt.verifyToken, StrategicController.getStrategicById);
    app.post('/strategic/insertStrategic', authJwt.verifyToken, StrategicController.insertStrategic);
    app.post('/strategic/updateStrategicById', authJwt.verifyToken, StrategicController.updateStrategicById);
    app.post('/strategic/deleteStrategicById', authJwt.verifyToken, StrategicController.deleteStrategicById);
};
