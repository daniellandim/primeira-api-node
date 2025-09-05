import Mail from "../../lib/Mail";

class WelcomeEmailJob {
    get key() {
        return 'WelcomeEmail';
    }

    async handle({data}) {
        const {name, email} = data;
        Mail.send({
            to: email,
            subject: "bem vindo ao sistema",
            text: `Olá ${name}, seja bem vindo ao sistema`,
        })
    }
}

export default new WelcomeEmailJob();