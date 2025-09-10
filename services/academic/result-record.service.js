const { ResultRecordModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getResultRecordById = (data, connection) => ResultRecordModel.getResultRecordById(data, connection)
Task.updateResultRecordById = (data, connection) => ResultRecordModel.updateResultRecordById(data, connection)
Task.insertResultRecord = (data, connection) => ResultRecordModel.insertResultRecord(data, connection)

module.exports = Task
