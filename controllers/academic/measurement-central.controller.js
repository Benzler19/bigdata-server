const { MeasurementCentralService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}
Task.getMeasurementCentralById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await MeasurementCentralService.getMeasurementCentralById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateMeasurementCentralById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await MeasurementCentralService.updateMeasurementCentralById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.deleteMeasurementCentralById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MeasurementCentralService.deleteMeasurementCentralById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertMeasurementCentral = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MeasurementCentralService.insertMeasurementCentral(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

module.exports = Task