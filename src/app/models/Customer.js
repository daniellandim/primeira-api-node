import BaseModel from "./BaseModel";
import Sequelize from 'sequelize';

class Customer extends BaseModel {
    static init(sequelize)
    {
        super.init({
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            name: Sequelize.STRING,
            email: Sequelize.STRING,
            status: Sequelize.ENUM('active', 'archived'),
        }, {
            sequelize,
            modelName: 'Customer',
            tableName: 'customers',
            timestamps: true,

        });
        return this;
    }
    static associate(models){
        this.hasMany(models.Contact, { as: 'Contacts' });
    }
}
export default Customer;