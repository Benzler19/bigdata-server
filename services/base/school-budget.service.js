// services/base/schedule.service.js

const { SchoolBudgetModel,ReportPublicUtilitiesModel,ConstructionInfoModel,AssetModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getSchoolBudgetBy = (data, connection) => SchoolBudgetModel.getSchoolBudgetBy(data, connection);
Task.getSchoolBudgetBySchoolAll = async (data, connection) => {
    const budget = await SchoolBudgetModel.getSchoolBudgetBySchoolAll(data, connection);
  
    if (data.report_case === 1) {
      const public_utilities = await ReportPublicUtilitiesModel.getReportPublicUtilitiesAllSchoolBy(data, connection);
      const construction_info = await ConstructionInfoModel.getConstructionInfoBy(data, connection);
      const asset = await AssetModel.getAssetBy(data,connection)
      budget.data.forEach(budgetItem => {
        const matchedPublicUtility = public_utilities.data.find(publicUtilityItem => publicUtilityItem.school_table_uuid === budgetItem.school_table_uuid);
        const matchedConstructionInfo = construction_info.data.find(constructionInfoItem => constructionInfoItem.school_table_uuid === budgetItem.school_table_uuid);
        const matchedAsset = asset.data.find(constructionInfoItem => constructionInfoItem.school_table_uuid === budgetItem.school_table_uuid);
  
        if (matchedPublicUtility) {
          Object.assign(budgetItem, matchedPublicUtility);
        }
        
        if (matchedConstructionInfo) {
          Object.assign(budgetItem, matchedConstructionInfo);
        }

        if (matchedAsset) {
            Object.assign(budgetItem, matchedAsset);
          }
      });
    }
    return budget;
  };
  
Task.getSchoolBudgetById = (data, connection) => SchoolBudgetModel.getSchoolBudgetById(data, connection);
Task.insertSchoolBudget = (data, connection) => SchoolBudgetModel.insertSchoolBudget(data, connection);
Task.updateSchoolBudgetById = (data, connection) => SchoolBudgetModel.updateSchoolBudgetById(data, connection);
Task.deleteSchoolBudgetById = (data, connection) => SchoolBudgetModel.deleteSchoolBudgetById(data, connection);

module.exports = Task;
