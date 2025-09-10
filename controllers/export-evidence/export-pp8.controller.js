const { ExportPP8Service, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getExportPP8By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP8Service.getExportPP8By(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task