// routes/base/Onet.route.js

const { authJwt } = require("../../middlewares");
const { OnetController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/onet/getOnetBy', authJwt.verifyToken, OnetController.getOnetBy);
    app.post('/onet/getOnetById', authJwt.verifyToken, OnetController.getOnetById);
    app.post('/onet/insertOnet', authJwt.verifyToken, OnetController.insertOnet);
    app.post('/onet/updateOnetById', authJwt.verifyToken, OnetController.updateOnetById);
    app.post('/onet/deleteOnetById', authJwt.verifyToken, OnetController.deleteOnetById);
    // ... Add more routes as needed
};
