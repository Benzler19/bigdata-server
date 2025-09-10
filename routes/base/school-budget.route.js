// routes/base/school-budget.route.js

const { authJwt } = require("../../middlewares");
const { SchoolBudgetController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/school-budget/getSchoolBudgetBy', authJwt.verifyToken, SchoolBudgetController.getSchoolBudgetBy);
    app.post('/school-budget/getSchoolBudgetById', authJwt.verifyToken, SchoolBudgetController.getSchoolBudgetById);
    app.post('/school-budget/insertSchoolBudget', authJwt.verifyToken, SchoolBudgetController.insertSchoolBudget);
    app.post('/school-budget/updateSchoolBudgetById', authJwt.verifyToken, SchoolBudgetController.updateSchoolBudgetById);
    app.post('/school-budget/deleteSchoolBudgetById', authJwt.verifyToken, SchoolBudgetController.deleteSchoolBudgetById);
    app.post('/school-budget/getSchoolBudgetBySchoolAll', authJwt.verifyToken, SchoolBudgetController.getSchoolBudgetBySchoolAll);
    // ... Add more routes as needed
};
