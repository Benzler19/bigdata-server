const { authJwt } = require("../../middlewares");
const { PositionController } = require('../../controllers');

module.exports = function (app) {
    app.post('/position/getPositionBy', PositionController.getPositionBy);
    app.post('/position/getPositionById', PositionController.getPositionById);
    app.post('/position/updatePositionById', PositionController.updatePositionById);
    app.post('/position/insertPosition', PositionController.insertPosition);
    app.post('/position/deletePositionById', authJwt.verifyToken, PositionController.deletePositionById);
}
