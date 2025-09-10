// routes/base/learningSubGroup.route.js

const { authJwt } = require("../../middlewares");
const { LearningSubGroupController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/learning-sub-group/getLearningSubGroupBy', authJwt.verifyToken, LearningSubGroupController.getLearningSubGroupBy);
    app.post('/learning-sub-group/getLearningSubGroupById', authJwt.verifyToken, LearningSubGroupController.getLearningSubGroupById);
    app.post('/learning-sub-group/insertLearningSubGroup', authJwt.verifyToken, LearningSubGroupController.insertLearningSubGroup);
    app.post('/learning-sub-group/updateLearningSubGroupById', authJwt.verifyToken, LearningSubGroupController.updateLearningSubGroupById);
    app.post('/learning-sub-group/deleteLearningSubGroupById', authJwt.verifyToken, LearningSubGroupController.deleteLearningSubGroupById);
    // ... Add more routes as needed
};
