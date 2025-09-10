// routes/base/curriculum.route.js

const { authJwt } = require("../../middlewares");
const {CurriculumController} = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/curriculum/getCurriculumBy', authJwt.verifyToken, CurriculumController.getCurriculumBy);
    app.post('/curriculum/getCurriculumById', authJwt.verifyToken, CurriculumController.getCurriculumById);
    app.post('/curriculum/getCurriculumByYearClassID', authJwt.verifyToken, CurriculumController.getCurriculumByYearClassID);
    app.post('/curriculum/insertCurriculum', authJwt.verifyToken, CurriculumController.insertCurriculum);
    app.post('/curriculum/updateCurriculumById', authJwt.verifyToken, CurriculumController.updateCurriculumById);
    app.post('/curriculum/deleteCurriculumById', authJwt.verifyToken, CurriculumController.deleteCurriculumById);
    app.post('/curriculum/insertCurriculumSchoolBudget', authJwt.verifyToken, CurriculumController.insertCurriculumSchoolBudget);
    app.post('/curriculum/updateCurriculumSchoolBudgetById', authJwt.verifyToken, CurriculumController.updateCurriculumSchoolBudgetById);
    app.post('/curriculum/deleteCurriculumSchoolBudgetById', authJwt.verifyToken, CurriculumController.deleteCurriculumSchoolBudgetById);
    // ... Add more routes as needed
};
