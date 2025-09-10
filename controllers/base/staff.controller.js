const { StaffService, } = require('../../services');

const Task = function (Task) {
    this.Task = Task.Task;
}

Task.getStaffBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StaffService.getStaffBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getNumberStaffBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StaffService.getNumberStaffBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})


Task.getStaffById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StaffService.getStaffById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateStaffById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StaffService.updateStaffById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

Task.insertStaff = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StaffService.insertStaff(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertUploadStaff = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StaffService.insertUploadStaff(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

Task.deleteStaffById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StaffService.deleteStaffById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

Task.updateStaffRegaliaById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StaffService.updateStaffRegaliaById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

Task.insertStaffRegalia = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StaffService.insertStaffRegalia(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

module.exports = Task;
