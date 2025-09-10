// routes/base/Training.route.js

const { authJwt } = require("../../middlewares");
const { TrainingController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/training/getTrainingBy', authJwt.verifyToken, TrainingController.getTrainingBy);
    app.post('/training/getTrainingById', authJwt.verifyToken, TrainingController.getTrainingById);
    app.post('/training/insertTraining', authJwt.verifyToken, TrainingController.insertTraining);
    app.post('/training/updateTrainingById', authJwt.verifyToken, TrainingController.updateTrainingById);
    app.post('/training/deleteTrainingById', authJwt.verifyToken, TrainingController.deleteTrainingById);
    // ... Add more routes as needed
};
