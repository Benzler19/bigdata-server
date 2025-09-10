// Models/base/room.service.js
const { RoomModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getRoomBy = (data, connection) => RoomModel.getRoomBy(data, connection);
Task.getRoomById = (data, connection) => RoomModel.getRoomById(data, connection);
Task.insertRoom = (data, connection) => RoomModel.insertRoom(data, connection);
Task.updateRoomById = (data, connection) => RoomModel.updateRoomById(data, connection);
Task.deleteRoomById = (data, connection) => RoomModel.deleteRoomById(data, connection);
Task.checkRoom = (data, connection) => RoomModel.checkRoom(data, connection);
Task.getRoomByBuilding = (data, connection) => RoomModel.getRoomByBuilding(data, connection);

module.exports = Task;
