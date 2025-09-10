const { ExportPP2Service, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getExportPP2By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP2Service.getExportPP2By(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task