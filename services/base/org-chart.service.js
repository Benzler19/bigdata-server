const { OrgChartModel,AttachmentModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getOrgChartById = (data, connection) => OrgChartModel.getOrgChartById(data, connection)
Task.insertOrgChart = async  (data, connection) => {
    try {
        await AttachmentModel.deleteAttachmentById(data, connection)
        await OrgChartModel.deleteOrgChartById(data, connection)
        let org = await OrgChartModel.insertOrgChart(data, connection)
        data.ref_id = org.data.insertId
        await AttachmentModel.insertAttachment(data, connection)
    } catch (error) {
    }
  
}
Task.deleteOrgChartById = async (data, connection) => {
    await AttachmentModel.deleteAttachmentById(data, connection)
    await OrgChartModel.deleteOrgChartById(data, connection)
}

module.exports = Task;
