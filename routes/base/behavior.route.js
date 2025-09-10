// routes/base/award.route.js

const { authJwt } = require("../../middlewares");
const { BehaviorController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/behavior/getBehaviorBy',authJwt.verifyToken, BehaviorController.getBehaviorBy);
    app.post('/behavior/getBehaviorById',authJwt.verifyToken, BehaviorController.getBehaviorById);
    app.post('/behavior/insertBehavior',authJwt.verifyToken, BehaviorController.insertBehavior);
    app.post('/behavior/updateBehaviorById',authJwt.verifyToken, BehaviorController.updateBehaviorById);
    app.post('/behavior/deleteBehaviorById',authJwt.verifyToken, BehaviorController.deleteBehaviorById);
    // ... Add more routes as needed
};
