const { SourceService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}
Task.getSourceById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SourceService.getSourceById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateSourceById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SourceService.updateSourceById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.deleteSourceById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await SourceService.deleteSourceById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertSource = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await SourceService.insertSource(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

module.exports = Task