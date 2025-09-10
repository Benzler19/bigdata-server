
const { SubjectModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getSubjectBy = (data, connection) => SubjectModel.getSubjectBy(data, connection);
Task.getSubjectById = (data, connection) => SubjectModel.getSubjectById(data, connection);
Task.insertSubject = (data, connection) => SubjectModel.insertSubject(data, connection);
Task.insertUploadSubject = (data, connection) => SubjectModel.insertUploadSubject(data, connection);
Task.updateSubjectById = (data, connection) => SubjectModel.updateSubjectById(data, connection);
Task.deleteSubjectById = (data, connection) => SubjectModel.deleteSubjectById(data, connection);

module.exports = Task;
