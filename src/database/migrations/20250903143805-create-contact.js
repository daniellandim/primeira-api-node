'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up (queryInterface, Sequelize) {

     return queryInterface.createTable(
         'contacts', {
             id:{
                 type: Sequelize.INTEGER,
                 allowNull: false,
                 autoIncrement: true,
                 primaryKey: true
             },
             customer_id: {
                 type: Sequelize.INTEGER,
                 allowNull: false,
                 references: {
                     model: 'customers',
                     key: 'id'
                 },
                 onUpdate: 'CASCADE',
                 onDelete: 'CASCADE',
             },
             name: {
                 type: Sequelize.STRING,
                 allowNull: false
             },
             email: {
                 type: Sequelize.STRING,
                 allowNull: false,
                 unique: true
             },
             status: {
                 type: Sequelize.ENUM('active', 'archived'),
                 allowNull: false,
                 defaultValue: 'active'
             },
             created_at: {
                 type: Sequelize.DATE,
                 allowNull: false
             },
             updated_at: {
                 type: Sequelize.DATE,
                 allowNull: false
             },
         });
  },

  down (queryInterface) {

    return queryInterface.dropTable('contacts');

  }
};
