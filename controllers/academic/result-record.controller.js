const { ResultRecordService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}
Task.getResultRecordById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ResultRecordService.getResultRecordById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateResultRecordById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ResultRecordService.updateResultRecordById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.insertResultRecord = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ResultRecordService.insertResultRecord(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

module.exports = Task