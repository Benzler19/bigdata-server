// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { PurPlanController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/pur-plan/getPurPlanBy', authJwt.verifyToken, PurPlanController.getPurPlanBy);
    app.post('/pur-plan/getPurPlanById', authJwt.verifyToken, PurPlanController.getPurPlanById);
    app.post('/pur-plan/insertPurPlan', authJwt.verifyToken, PurPlanController.insertPurPlan);
    app.post('/pur-plan/updatePurPlanById', authJwt.verifyToken, PurPlanController.updatePurPlanById);
    app.post('/pur-plan/deletePurPlanById', authJwt.verifyToken, PurPlanController.deletePurPlanById);
    // ... Add more routes as needed
};
