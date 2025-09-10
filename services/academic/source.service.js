const { SourceModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getSourceById =  (data, connection) =>SourceModel.getSourceById(data, connection)
  
Task.updateSourceById = (data, connection) =>SourceModel.updateSourceById(data, connection)
Task.insertSource = (data, connection) =>SourceModel.insertSource(data, connection)
Task.deleteSourceById = (data, connection) =>SourceModel.deleteSourceById(data, connection)

module.exports = Task
