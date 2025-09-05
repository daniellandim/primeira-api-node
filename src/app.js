import 'dotenv/config';
import "./database";
import sentryConfig from "./config/sentry";
import express from "express";
import Sentry from "@sentry/node";
import Youch from "youch";
import routes from "./routes";

class App {
    constructor() {
        this.server = express();
        Sentry.init(sentryConfig);
        this.middlewares();
        this.routes();
        this.exceptionHandler()
    }

    middlewares() {
        this.server.use(express.json());
    }

    routes() {
        this.server.use(routes);
    }


    exceptionHandler() {
        this.server.use(async (err, req, res, next) => {

            if (process.env.NODE_ENV === 'development') {
                const errors = await new Youch(err, req).toJSON();
                return res.status(500).json(errors);
            }

            Sentry.captureException(err);
            return res.status(500).json({error: 'Internal server error'});

        });
    }

}

export default new App().server;