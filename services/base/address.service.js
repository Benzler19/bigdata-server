// services/base/building.service.js
const { AddressModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getAddressBy = (data, connection) => AddressModel.getAddressBy(data, connection);
Task.getAddressById = (data, connection) => AddressModel.getAddressById(data, connection);
Task.insertAddress = (data, connection) => AddressModel.insertAddress(data, connection);
Task.updateAddressById = (data, connection) => AddressModel.updateAddressById(data, connection);
Task.deleteAddressById = (data, connection) => AddressModel.deleteAddressById(data, connection);
Task.insertAddressNoId = (data, connection) => AddressModel.insertAddressNoId(data, connection);

module.exports = Task;
