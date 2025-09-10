// routes/base/EduDevPlan.route.js

const { authJwt } = require("../../middlewares");
const { EduDevPlanController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/edu-dev-plan/getEduDevPlanBy', authJwt.verifyToken, EduDevPlanController.getEduDevPlanBy);
    app.post('/edu-dev-plan/getEduDevPlanById', authJwt.verifyToken, EduDevPlanController.getEduDevPlanById);
    app.post('/edu-dev-plan/insertEduDevPlan', authJwt.verifyToken, EduDevPlanController.insertEduDevPlan);
    app.post('/edu-dev-plan/updateEduDevPlanById', authJwt.verifyToken, EduDevPlanController.updateEduDevPlanById);
    app.post('/edu-dev-plan/deleteEduDevPlanById', authJwt.verifyToken, EduDevPlanController.deleteEduDevPlanById);
    // ... Add more routes as needed
};
