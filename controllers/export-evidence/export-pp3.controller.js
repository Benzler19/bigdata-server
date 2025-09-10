const { ExportPP3Service, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getExportPP3By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP3Service.getExportPP3By(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateExportPP3StudentStatusBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP3Service.updateExportPP3StudentStatusBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task