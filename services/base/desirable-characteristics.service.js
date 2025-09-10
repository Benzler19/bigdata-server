// services/base/building.service.js
const { DesirableCharacteristicsModel,BehaviorModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getDesirableCharacteristicsBy = (data, connection) => DesirableCharacteristicsModel.getDesirableCharacteristicsBy(data, connection);
Task.getDesirableCharacteristicsById = (data, connection) => DesirableCharacteristicsModel.getDesirableCharacteristicsById(data, connection);
Task.insertDesirableCharacteristics = (data, connection) => DesirableCharacteristicsModel.insertDesirableCharacteristics(data, connection);
Task.updateDesirableCharacteristicsById = (data, connection) => DesirableCharacteristicsModel.updateDesirableCharacteristicsById(data, connection);
Task.deleteDesirableCharacteristicsById = (data, connection) => DesirableCharacteristicsModel.deleteDesirableCharacteristicsById(data, connection);
Task.getDesirableCharacteristicsWithBehaviorBy = (data, connection) => DesirableCharacteristicsModel.getDesirableCharacteristicsWithBehaviorBy(data, connection);

Task.deleteDesirableCharacteristicsWithBehavior = async (data, connection) => {
    try {
      const deleteDesirable = await DesirableCharacteristicsModel.deleteDesirableCharacteristicsById(data.desirable_characteristics_table_uuid, connection);
      const deleteBehavior = await BehaviorModel.deleteBehaviorById(data.desirable_characteristics_table_uuid, connection);
      return { deleteDesirable, deleteBehavior };
    } catch (error) {
      throw error;
    }
  }

module.exports = Task;
