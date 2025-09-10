const { ExportPP9Service, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getExportPP9By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP9Service.getExportPP9By(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task