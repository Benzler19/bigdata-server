const {MeasurementCentralModel,MeasurementModel } = require("../../models")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
}

Task.getMeasurementCentralById =  (data, connection) => MeasurementCentralModel.getMeasurementCentralById(data,connection)
   

Task.updateMeasurementCentralById = async (data, connection) =>{
  let measurement_central_model = await MeasurementCentralModel.updateMeasurementCentralById(data, connection)
  let delete_measurement_model = await MeasurementModel.deleteMeasurementById(data, connection)
  let measurement_model = await MeasurementModel.insertMeasurement(data,connection)

  return measurement_model
}

Task.insertMeasurementCentral = async (data, connection) =>{
  let measurement_central_table_uuid = uuidv4()
  data.measurement_central_table_uuid = measurement_central_table_uuid
  let measurement_central_model = await MeasurementCentralModel.insertMeasurementCentral(data, connection)
  let measurement_model = await MeasurementModel.insertMeasurement(data,connection)
  return measurement_model
}
Task.deleteMeasurementCentralById = async (data, connection) =>{
  let measurement_central_model = await MeasurementCentralModel.deleteMeasurementCentralById(data, connection)
  let measurement_model = await MeasurementModel.deleteMeasurementById(data, connection)
  return measurement_model
}

module.exports = Task
