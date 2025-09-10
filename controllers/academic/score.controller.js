const { ScoreService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}
Task.getScoreById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ScoreService.getScoreById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateScoreById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ScoreService.updateScoreById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.deleteScoreById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ScoreService.deleteScoreById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertScore = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ScoreService.insertScore(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

Task.getScoreActivityBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ScoreService.getScoreActivityBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.insertScoreActivity = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ScoreService.insertScoreActivity(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
})
Task.updateScoreActivityById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ScoreService.updateScoreActivityById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task