const { ExportPP4Service, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getExportPP4By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP4Service.getExportPP4By(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task