import ResourceCollection from './ResourceCollection.js';

class AbstractResource {
    constructor(resource) {
        this.resource = resource;            // objeto encapsulado
        this._only = null;                   // campos do próprio Resource
        this._relationsOnly = {};            // campos dos relacionamentos
        this._except = null;
        this._resourceClass = this.constructor;
    }

    fields() {
        return {};
    }

    when(condition, value) {
        return condition ? value : undefined;
    }

    collectionWhen(condition, collection, ResourceClass) {
        if (!condition) return [];

        const resourceCollection = ResourceClass.collection(collection);

        // Propaga o _relationsOnly do Resource pai para a collection
        if (this._relationsOnly) {
            resourceCollection._relationsOnly = this._relationsOnly;
        }

        // Aplica apenas os campos específicos do Resource atual se existir
        const onlyFields = this._relationsOnly?.[ResourceClass.name];
        if (onlyFields) {
            resourceCollection.only(onlyFields);
        }

        return resourceCollection.toArray();
    }


    toArray() {
        const result = {};
        const fields = this.fields();

        for (const [key, resolver] of Object.entries(fields)) {
            let value = typeof resolver === 'function' ? resolver() : resolver;

            // Resource único
            if (value?._resourceClass) {
                if (this._relationsOnly) value._relationsOnly = this._relationsOnly;
                if (this._except) value._except = this._except;
                const onlyFields = this._relationsOnly?.[value._resourceClass.name];
                value = onlyFields ? value.only(onlyFields).toArray() : value.toArray();
            }

            // Array de Resources
            if (Array.isArray(value) && value.length && value[0]?._resourceClass) {
                value = value.map(r => {
                    if (this._relationsOnly) r._relationsOnly = this._relationsOnly;
                    if (this._except) r._except = this._except;
                    const onlyFields = this._relationsOnly?.[r._resourceClass.name];
                    return onlyFields ? r.only(onlyFields).toArray() : r.toArray();
                });
            }

            result[key] = value;
        }

        if (this._only) {
            return Object.fromEntries(
                Object.entries(result).filter(([k]) => this._only.includes(k))
            );
        }

        if (this._except) {
            return Object.fromEntries(
                Object.entries(result).filter(([k]) => !this._except.includes(k))
            );
        }

        return result;
    }

    toJSON() {
        return this.toArray();
    }

    only(fields) {
        if (Array.isArray(fields)) {
            this._only = fields;
        } else if (typeof fields === 'object') {
            this._only = fields[this.constructor.name] || null;
            this._relationsOnly = { ...fields };
            delete this._relationsOnly[this.constructor.name];
        }
        return this;
    }

    except(fields) {
        if (Array.isArray(fields)) {
            this._except = fields;
        } else if (typeof fields === 'object') {
            this._except = fields[this.constructor.name] || null;
            this._relationsExcept = { ...fields };
            delete this._relationsExcept[this.constructor.name];
        }
        return this;
    }

    static make(resource) {
        const instance = new this(resource);
        instance._resourceClass = this;
        return instance;
    }

    static collection(resources) {
        return new ResourceCollection(this, resources);
    }
}

export default AbstractResource;
