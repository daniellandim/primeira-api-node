import _ from 'lodash';

class Filter {
    constructor(query) {
        this.query = query;
        this.where = {};
        this.order = [];
    }

    apply() {
        Object.keys(this.query).forEach((key) => {
            const methodName = key.includes('_') || key.includes('-')
                ? _.camelCase(key)
                : key;

            if (typeof this[methodName] === 'function') {
                this[methodName]();
            }
        });
        return this;
    }

    build() {
        return {
            where: this.where,
            order: this.order,
        };
    }
}

module.exports = Filter;
