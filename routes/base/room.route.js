// routes/base/Room.route.js
const { authJwt } = require("../../middlewares");
const { RoomController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/room/getRoomBy',  RoomController.getRoomBy);
    app.post('/room/getRoomById', authJwt.verifyToken, RoomController.getRoomById);
    app.post('/room/insertRoom', authJwt.verifyToken, RoomController.insertRoom);
    app.post('/room/updateRoomById', authJwt.verifyToken, RoomController.updateRoomById);
    app.post('/room/deleteRoomById', authJwt.verifyToken, RoomController.deleteRoomById);
    app.post('/room/checkRoom', authJwt.verifyToken, RoomController.checkRoom);
    app.post('/room/getRoomByBuilding', authJwt.verifyToken, RoomController.getRoomByBuilding);
    // ... Add more routes as needed
};
