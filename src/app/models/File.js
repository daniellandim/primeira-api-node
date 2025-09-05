import BaseModel from "./BaseModel";
import Sequelize from 'sequelize';


class File extends BaseModel {
    static init(sequelize)
    {
        super.init({
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            name: Sequelize.STRING,
            path: Sequelize.STRING,
        }, {
            sequelize,
            modelName: 'File',
            tableName: 'files',
            timestamps: true,

        });
        return this;
    }
    static associate(models){
        this.hasMany(models.User);
    }
}
export default File;