// routes/base/learningSubGroup.route.js

const { authJwt } = require("../../middlewares");
const { OnetScoreController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/onet_score/getOnetScoreBy',  OnetScoreController.getOnetScoreBy);
    app.post('/onet_score/getOnetScoreById',  OnetScoreController.getOnetScoreById);
    app.post('/onet_score/insertOnetScore',  OnetScoreController.insertOnetScore);
    app.post('/onet_score/updateOnetScoreId',  OnetScoreController.updateOnetScoreId);
    app.post('/onet_score/deleteOnetScoreId',  OnetScoreController.deleteOnetScoreId);
    app.post('/onet_score/getOnetScoreStudentBy',  OnetScoreController.getOnetScoreStudentBy);
    // ... Add more routes as needed
};
