// routes/base/Department.route.js

const { authJwt } = require("../../middlewares");
const { DepartmentController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/department/getDepartmentBy', authJwt.verifyToken, DepartmentController.getDepartmentBy);
    app.post('/department/getDepartmentById', authJwt.verifyToken, DepartmentController.getDepartmentById);
    app.post('/department/insertDepartment', authJwt.verifyToken, DepartmentController.insertDepartment);
    app.post('/department/updateDepartmentById', authJwt.verifyToken, DepartmentController.updateDepartmentById);
    app.post('/department/deleteDepartmentById', authJwt.verifyToken, DepartmentController.deleteDepartmentById);
    // ... Add more routes as needed
};
