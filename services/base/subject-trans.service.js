
const { SubjectTransModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getSubjectTransBy = (data, connection) => SubjectTransModel.getSubjectTransBy(data, connection);
Task.getSubjectTransById = (data, connection) => SubjectTransModel.getSubjectTransById(data, connection);
Task.insertSubjectTrans = (data, connection) => SubjectTransModel.insertSubjectTrans(data, connection);
Task.updateSubjectTransById = (data, connection) => SubjectTransModel.updateSubjectTransById(data, connection);
Task.deleteSubjectTransById = (data, connection) => SubjectTransModel.deleteSubjectTransById(data, connection);

module.exports = Task;
