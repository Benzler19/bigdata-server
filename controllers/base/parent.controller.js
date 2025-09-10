const { ParentService } = require('../../services')

const Task = function (Task) {
    this.Task = parent.Task
}

Task.getParentBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ParentService.getParentBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getParentCheckId = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ParentService.getParentCheckId(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getParentById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ParentService.getParentById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateParentById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ParentService.updateParentById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertParent = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ParentService.insertParent(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteParentById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ParentService.deleteParentById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

module.exports = Task
