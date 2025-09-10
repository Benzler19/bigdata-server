// routes/base/Activity.route.js

const { authJwt } = require("../../middlewares");
const { ActivityController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/activity/getActivityBy', authJwt.verifyToken, ActivityController.getActivityBy);
    app.post('/activity/getActivityById', authJwt.verifyToken, ActivityController.getActivityById);
    app.post('/activity/insertActivity', authJwt.verifyToken, ActivityController.insertActivity);
    app.post('/activity/updateActivityById', authJwt.verifyToken, ActivityController.updateActivityById);
    app.post('/activity/deleteActivityById', authJwt.verifyToken, ActivityController.deleteActivityById);
    // ... Add more routes as needed
};