// routes/base/LearningRes.route.js

const { authJwt } = require("../../middlewares");
const { LearningResController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/learning-res/getLearningResBy', LearningResController.getLearningResBy);
    app.post('/learning-res/getLearningResById', authJwt.verifyToken, LearningResController.getLearningResById);
    app.post('/learning-res/insertLearningRes', authJwt.verifyToken, LearningResController.insertLearningRes);
    app.post('/learning-res/updateLearningResById', authJwt.verifyToken, LearningResController.updateLearningResById);
    app.post('/learning-res/deleteLearningResById', authJwt.verifyToken, LearningResController.deleteLearningResById);
    // ... Add more routes as needed
};
