const { ExportPP7Service, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getExportPP7By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP7Service.getExportPP7By(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getGradeStudentPP7By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP7Service.getGradeStudentPP7By(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
module.exports = Task