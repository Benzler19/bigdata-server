// services/base/building.service.js

const { TempleModel, AddressModel } = require("../../models")
const { insertAddress } = require("./address.service")
const { v4: uuidv4 } = require('uuid');


const Task = function (task) {
  this.task = task.task
}

Task.getTempleBy = (data, connection) => TempleModel.getTempleBy(data, connection)
Task.getTempleById = (data, connection) => TempleModel.getTempleById(data, connection)
Task.insertTemple = (data, connection) => TempleModel.insertTemple(data, connection)
Task.updateTempleById = (data, connection) => TempleModel.updateTempleById(data, connection)
Task.deleteTempleById = (data, connection) => TempleModel.deleteTempleById(data, connection)

Task.insertTempleWithDistrict = async (data, connection) => {
   
    const address_table_uuid = uuidv4()
    try {
      const addressObject = {
        address_table_uuid:  address_table_uuid ,
        distrist_table_uuid: data.distrist_table_uuid,
        sub_district_table_uuid: data.sub_district_table_uuid,
        create_by: data.create_by,
      };
      const address = await AddressModel.insertAddressNoId(addressObject, connection);

      const templeWithAddressId = {
        address_table_uuid:  address_table_uuid ,
        temple_name: data.temple_name,
        temple_type: data.temple_type,
        description: data.description,
        create_by: data.create_by,
      };
      const temple = await TempleModel.insertTemple(templeWithAddressId, connection);

    } catch (error) {
      throw error;
    }
  };


  Task.updateTempleWithDistrict = async (data, connection) => {

    try {
      const addressObject = {
        address_table_uuid:  data.address_table_uuid ,
        distrist_table_uuid: data.distrist_table_uuid,
        sub_district_table_uuid: data.sub_district_table_uuid,
        update_by: data.update_by,
      };
      const address = await AddressModel.updateAddressById(addressObject, connection);

      const templeWithAddressId = {
        temple_table_uuid : data.temple_table_uuid,
        address_table_uuid:  data.address_table_uuid ,
        temple_name: data.temple_name,
        temple_type: data.temple_type,
        description: data.description,
        update_by: data.update_by,
      };
      const temple = await TempleModel.updateTempleById(templeWithAddressId, connection);

    } catch (error) {
      throw error;
    }
  };
module.exports = Task
