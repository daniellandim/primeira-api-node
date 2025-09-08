import BaseModel from "./BaseModel";
import Sequelize from 'sequelize';

class ContactType extends BaseModel {
    static init(sequelize){
        super.init({
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            name: Sequelize.STRING,
        }, {
            sequelize,
            modelName: 'ContactType',
            tableName: 'contact_types',
        });
        return this;
    }
}
export default ContactType;