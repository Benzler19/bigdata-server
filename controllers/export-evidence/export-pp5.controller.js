const { ExportPP5Service, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getExportPP5By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP5Service.getExportPP5By(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getCheckTimeSubjectPP5By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP5Service.getCheckTimeSubjectPP5By(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getCheckTimeSummaryPP5By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP5Service.getCheckTimeSummaryPP5By(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task