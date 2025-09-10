// routes/base/org_pos.route.js

const { authJwt } = require("../../middlewares");
const { OrgPosController } = require('../../controllers');

module.exports = function (app) {
    app.post('/org-pos/getOrgPosBy', authJwt.verifyToken, OrgPosController.getOrgPosBy);
    app.post('/org-pos/getOrgPosById', authJwt.verifyToken, OrgPosController.getOrgPosById);
    app.post('/org-pos/insertOrgPos', authJwt.verifyToken, OrgPosController.insertOrgPos);
    app.post('/org-pos/updateOrgPosById', authJwt.verifyToken, OrgPosController.updateOrgPosById);
    app.post('/org-pos/deleteOrgPosById', authJwt.verifyToken, OrgPosController.deleteOrgPosById);
    // ... Add more routes as needed
};
