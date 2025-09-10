// Services/base/room.Service.js

const { RoomService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getRoomBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await RoomService.getRoomBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getRoomById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await RoomService.getRoomById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertRoom = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await RoomService.insertRoom(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateRoomById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await RoomService.updateRoomById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteRoomById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await RoomService.deleteRoomById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.checkRoom = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await RoomService.checkRoom(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getRoomByBuilding = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await RoomService.getRoomByBuilding(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
