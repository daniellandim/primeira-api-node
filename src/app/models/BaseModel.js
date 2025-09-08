import {Model} from 'sequelize';

function parseRelations(relations, model) {
    if (!relations || relations.length === 0) return [];

    const include = [];

    relations.forEach((relation) => {
        const parts = relation.split('.');
        let currentModel = model;
        let currentInclude = include;

        parts.forEach((part) => {
            const association = currentModel.associations[part];
            if (!association) {
                console.error(
                    `Associação '${part}' não encontrada no modelo '${currentModel.name}'`
                );
                return;
            }

            let existing = currentInclude.find((i) => i.as === association.as);

            if (!existing) {
                existing = {
                    model: association.target,
                    as: association.as || association.target.name,
                    include: [],
                };
                currentInclude.push(existing);
            }

            currentModel = association.target;
            currentInclude = existing.include;
        });
    });

    return include;
}

export default class BaseModel extends Model {
    static query() {
        return new QueryBuilder(this);
    }
}

class QueryBuilder {
    constructor(model) {
        this.model = model;
        this.options = {};
        this.relations = [];
    }

    with(relations = []) {
        if (typeof relations === 'string') {
            relations = [relations];
        }
        this.relations = relations;
        return this;
    }

    where(conditions = {}) {
        this.options.where = {...(this.options.where || {}), ...conditions};
        return this;
    }

    orderBy(field, direction = 'ASC') {
        this.options.order = [
            ...(this.options.order || []),
            [field, direction.toUpperCase()],
        ];
        return this;
    }

    async paginate(request) {
        const page = Number(request.query.page) || 1;
        const perPage = Number(request.query.perPage) || 10;

        const include = parseRelations(this.relations, this.model);

        const {rows, count} = await this.model.findAndCountAll({
            ...this.options,
            include: include.length ? include : this.options.include,
            limit: perPage,
            offset: (page - 1) * perPage,
        });

        return {
            data: rows,
            meta: {
                total: count,
                page,
                perPage,
                totalPages: Math.ceil(count / perPage),
            },
            links: {
                first: `?page=1&perPage=${perPage}`,
                last: `?page=${Math.ceil(count / perPage)}&perPage=${perPage}`,
                prev: page > 1 ? `?page=${page - 1}&perPage=${perPage}` : null,
                next:
                    page < Math.ceil(count / perPage)
                        ? `?page=${page + 1}&perPage=${perPage}`
                        : null,
            },
        };
    }

    async get() {
        const include = parseRelations(this.relations, this.model);
        return this.model.findAll({...this.options, include});
    }

    async first() {
        const include = parseRelations(this.relations, this.model);

        if (!this.options.order) {
            const pk = this.model.primaryKeyAttribute || 'id';
            this.options.order = [[pk, 'ASC']];
        }

        return this.model.findOne({...this.options, include});
    }

    async find(id) {
        const include = parseRelations(this.relations, this.model);
        return this.model.findByPk(id, {...this.options, include});
    }
}
