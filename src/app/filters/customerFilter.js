import {Op} from 'sequelize'
import {parseISO} from 'date-fns';
import Filter from './Filter';

class CustomerFilter extends Filter {

    name() {
        const {name} = this.query;
        this.where.name = {[Op.iLike]: `%${name}%`};

    }

    email() {
        const {email} = this.query;
        this.where.email = {[Op.iLike]: email};
    }

    status() {
        const {status} = this.query;
        this.where.status = {[Op.in]: status.split(',')};

    }

    createdBefore() {
        const {createdBefore} = this.query;

        this.where.created_at = {
            ...(this.where.created_at || {}),
            [Op.gte]: parseISO(createdBefore),
        };

    }

    createdAfter() {
        const {createdAfter} = this.query;

        this.where.created_at = {
            ...(this.where.created_at || {}),
            [Op.lte]: parseISO(createdAfter),
        };

    }

    updatedBefore() {
        const {updatedBefore} = this.query;
        this.where.updated_at = {
            ...(this.where.updated_at || {}),
            [Op.gte]: parseISO(updatedBefore),
        };

    }

    updatedAfter() {
        const {updatedAfter} = this.query;

        this.where.updated_at = {
            ...(this.where.updated_at || {}),
            [Op.lte]: parseISO(updatedAfter),
        };

    }

    sort() {
        const {sort} = this.query;
        this.order = sort.split(',').map(item => item.split(':'));
    }

    page() {
        const {page = 1} = this.query;
        this.offset = (page - 1) * 10;
        this.limit = 10;
    }
    perPage(){
        const {perPage = 10} = this.query;
        this.limit = perPage;
    }
}

module.exports = CustomerFilter;
