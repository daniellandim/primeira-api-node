class ResourceCollection {
    constructor(ResourceClass, resources) {
        this.ResourceClass = ResourceClass;
        this.resources = resources || [];
        this._only = null;
        this._except = null;
        this._relationsOnly = {};
    }

    only(fields) {
        if (Array.isArray(fields)) {
            this._only = fields;
        } else if (typeof fields === 'object') {
            this._only = fields[this.ResourceClass.name] || null;
            this._relationsOnly = { ...fields };
            delete this._relationsOnly[this.ResourceClass.name];
        }
        return this;
    }

    except(fields) {
        this._except = fields;
        return this;
    }

    toArray() {
        return this.resources.map(r => {
            const resource = new this.ResourceClass(r);
            if (this._only) resource.only(this._only);
            if (this._except) resource.except(this._except);
            if (this._relationsOnly) resource._relationsOnly = this._relationsOnly;
            return resource.toArray();
        });
    }

    toJSON() {
        return this.toArray();
    }
}

export default ResourceCollection;
