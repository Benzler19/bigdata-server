// Services/base/building.Service.js

const { EventService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getEventBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EventService.getEventBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getEventById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EventService.getEventById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertEvent = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EventService.insertEvent(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateEventById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EventService.updateEventById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteEventById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EventService.deleteEventById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
