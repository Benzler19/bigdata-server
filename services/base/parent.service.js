const APP_CONFIG = require("../../configs/app")
const jwt = require("jsonwebtoken")
const { ParentModel } = require("../../models")

const Task = function (Task) {
    this.Task = Task.Task
}

Task.getParentBy = (data, connection) => ParentModel.getParentBy(data, connection)
Task.getParentCheckId = (data, connection) => ParentModel.getParentCheckId(data, connection)
Task.getParentById = (data, connection) => ParentModel.getParentById(data, connection)
Task.updateParentById = (data, connection) => ParentModel.updateParentById(data, connection)
Task.insertParent = (data, connection) => ParentModel.insertParent(data, connection)
Task.deleteParentById = (data, connection) => ParentModel.deleteParentById(data, connection)

module.exports = Task
