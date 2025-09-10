// routes/base/SubsubClassTime.route.js

const { authJwt } = require("../../middlewares");
const { SubClassTimeController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/sub-class-time/getSubClassTimeBy', authJwt.verifyToken, SubClassTimeController.getSubClassTimeBy);
    app.post('/sub-class-time/getSubClassTimeById', authJwt.verifyToken, SubClassTimeController.getSubClassTimeById);
    app.post('/sub-class-time/insertSubClassTime', authJwt.verifyToken, SubClassTimeController.insertSubClassTime);
    app.post('/sub-class-time/updateSubClassTimeById', authJwt.verifyToken, SubClassTimeController.updateSubClassTimeById);
    app.post('/sub-class-time/deleteSubClassTimeById', authJwt.verifyToken, SubClassTimeController.deleteSubClassTimeById);
    // ... Add more routes as needed
};
