// routes/base/Address.route.js

const { authJwt } = require("../../middlewares");
const { AddressController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/address/getAddressBy', authJwt.verifyToken, AddressController.getAddressBy);
    app.post('/address/getAddressById', authJwt.verifyToken, AddressController.getAddressById);
    app.post('/address/insertAddress', authJwt.verifyToken, AddressController.insertAddress);
    app.post('/address/updateAddressById', authJwt.verifyToken, AddressController.updateAddressById);
    app.post('/address/deleteAddressById', authJwt.verifyToken, AddressController.deleteAddressById);
    // ... Add more routes as needed
};
