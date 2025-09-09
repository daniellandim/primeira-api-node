import AbstractResource from "./AbstractResource";

class ContactTypeResource extends AbstractResource {
    fields() {
        return {
            id: () => this.resource.id,
            name: () => this.resource.name,
            createdAt: () => this.resource.createdAt,
            updatedAt: () => this.resource.updatedAt,
        };
    }
}

export default ContactTypeResource;
