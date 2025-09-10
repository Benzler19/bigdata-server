

const { EducationTypeService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getEducationTypeBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EducationTypeService.getEducationTypeBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getEducationTypeById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EducationTypeService.getEducationTypeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertEducationType = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EducationTypeService.insertEducationType(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateEducationTypeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EducationTypeService.updateEducationTypeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteEducationTypeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EducationTypeService.deleteEducationTypeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
