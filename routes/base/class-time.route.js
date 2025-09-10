// routes/base/class-time.route.js

const { authJwt } = require("../../middlewares");
const { ClassTimeController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/class-time/getClassTimeBy',authJwt.verifyToken, ClassTimeController.getClassTimeBy);
    app.post('/class-time/getAdminClassTimeBy',authJwt.verifyToken, ClassTimeController.getAdminClassTimeBy);
    app.post('/class-time/getClassTimeById',authJwt.verifyToken, ClassTimeController.getClassTimeById);
    app.post('/class-time/insertClassTime',authJwt.verifyToken, ClassTimeController.insertClassTime);
    app.post('/class-time/updateClassTimeById',authJwt.verifyToken, ClassTimeController.updateClassTimeById);
    app.post('/class-time/deleteClassTimeById',authJwt.verifyToken, ClassTimeController.deleteClassTimeById);
    // ... Add more routes as needed 
};
