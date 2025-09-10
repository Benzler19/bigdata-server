// Services/base/building.Service.js

const { AddressService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getAddressBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AddressService.getAddressBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getAddressById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AddressService.getAddressById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertAddress = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AddressService.insertAddress(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateAddressById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AddressService.updateAddressById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAddressById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AddressService.deleteAddressById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertAddressNoId = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AddressService.insertAddressNoId(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
