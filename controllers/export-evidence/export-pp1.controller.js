const { ExportPP1Service, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getExportPP1By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP1Service.getExportPP1By(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getExportPP2By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP1Service.getExportPP2By(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getCheckYearClassBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP1Service.getCheckYearClassBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getGradeStudentBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP1Service.getGradeStudentBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateExportStudentStatusBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP1Service.updateExportStudentStatusBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getReadAnalysisAndCharacteristics = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP1Service.getReadAnalysisAndCharacteristics(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getCheckCreditCurriculumby = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExportPP1Service.getCheckCreditCurriculumby(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task