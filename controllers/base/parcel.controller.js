// Controllers/base/org_pos.controller.js
const { ParcelService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getAmountAssetBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ParcelService.getAmountAssetBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});
Task.getAssetSchoolById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ParcelService.getAssetSchoolById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getAssetSchoolYear = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ParcelService.getAssetSchoolYear(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getAssetSchoolByYear = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ParcelService.getAssetSchoolByYear(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getAsset = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ParcelService.getAsset(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task