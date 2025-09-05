class DummyJob {
    get key() {
        return 'DummyJob';
    }

    async handle({data}) {
        const {message} = data;
        console.log(message);
    }
}

export default new DummyJob();