// controllers/base/school.controller.js

const { SchoolService } = require("../../services");
// update branch dev test845351498463250
const Task = function (task) {
  this.task = task.task;
};

Task.getSchoolBy = (req, res) =>
  req.useConnection(async (connection, success, error) => {
    try {
      const result = await SchoolService.getSchoolBy(req.body, connection);
      success(result);
    } catch (err) {
      error(err);
    }
  });

Task.getOnlySchoolBy = (req, res) =>
  req.useConnection(async (connection, success, error) => {
    try {
      const result = await SchoolService.getOnlySchoolBy(req.body, connection);
      success(result);
    } catch (err) {
      error(err);
    }
  });

Task.getSchoolCheckBy = (req, res) =>
  req.useConnection(async (connection, success, error) => {
    try {
      const result = await SchoolService.getSchoolCheckBy(req.body, connection);
      success(result);
    } catch (err) {
      error(err);
    }
  });

Task.getSchoolById = (req, res) =>
  req.useConnection(async (connection, success, error) => {
    try {
      const result = await SchoolService.getSchoolById(req.body, connection);
      success(result);
    } catch (err) {
      error(err);
    }
  });
Task.getSchoolWuthGroupById = (req, res) =>
  req.useConnection(async (connection, success, error) => {
    try {
      const result = await SchoolService.getSchoolWuthGroupById(req.body, connection);
      success(result);
    } catch (err) {
      error(err);
    }
  });

Task.getAddeersById = (req, res) =>
  req.useConnection(async (connection, success, error) => {
    try {
      const result = await SchoolService.getAddeersById(req.body, connection);
      success(result);
    } catch (err) {
      error(err);
    }
  });

Task.insertSchool = (req, res) =>
  req.useTransaction(async (connection, success, error) => {
    try {
      await SchoolService.insertSchool(req.body, connection);
      success();
    } catch (err) {
      error(err);
    }
  });

Task.updateSchoolById = (req, res) =>
  req.useTransaction(async (connection, success, error) => {
    try {
      await SchoolService.updateSchoolById(req.body, connection);
      success();
    } catch (err) {
      error(err);
    }
  });

Task.deleteSchoolById = (req, res) =>
  req.useTransaction(async (connection, success, error) => {
    try {
      await SchoolService.deleteSchoolById(req.body, connection);
      success();
    } catch (err) {
      error(err);
    }
  });

Task.insertSchoolAddress = (req, res) =>
  req.useTransaction(async (connection, success, error) => {
    try {
      await SchoolService.insertSchoolAddress(req.body, connection);
      success();
    } catch (err) {
      error(err);
    }
  });

Task.updateSchoolAddressById = (req, res) =>
  req.useTransaction(async (connection, success, error) => {
    try {
      await SchoolService.updateSchoolAddressById(req.body, connection);
      success();
    } catch (err) {
      error(err);
    }
  });

module.exports = Task;
