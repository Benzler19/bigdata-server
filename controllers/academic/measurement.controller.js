const { MeasurementService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}
Task.getMeasurementById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await MeasurementService.getMeasurementById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateMeasurementById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await MeasurementService.updateMeasurementById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.deleteMeasurementById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MeasurementService.deleteMeasurementById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertMeasurement = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MeasurementService.insertMeasurement(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

module.exports = Task