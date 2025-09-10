const { ExportPP6Service, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getExportPP6By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP6Service.getExportPP6By(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getExportPP6SubjectBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP6Service.getExportPP6SubjectBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getExportPP6ClassRoomSubjectBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP6Service.getExportPP6ClassRoomSubjectBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})


Task.getExportPP6PeriodType2 = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP6Service.getExportPP6PeriodType2(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task