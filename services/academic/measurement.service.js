const {MeasurementModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getMeasurementById =  (data, connection) =>  MeasurementModel.getMeasurementById(data,connection)
Task.updateMeasurementById = (data, connection) =>MeasurementModel.updateMeasurementById(data, connection)
Task.insertMeasurement = (data, connection) =>MeasurementModel.insertMeasurement(data, connection)
Task.deleteMeasurementById = (data, connection) =>MeasurementModel.deleteMeasurementById(data, connection)

module.exports = Task
