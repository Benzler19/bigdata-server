const { AttachmentModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getAttachmentById = (data, connection) => AttachmentModel.getAttachmentById(data, connection);
Task.updateAttachmentById = (data, connection) => AttachmentModel.updateAttachmentById(data, connection);
Task.insertAttachment = (data, connection) => AttachmentModel.insertAttachment(data, connection);
Task.deleteAttachmentById = (data, connection) => AttachmentModel.deleteAttachmentById(data, connection);

module.exports = Task;
