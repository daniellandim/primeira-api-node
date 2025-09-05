import beeQueue from 'bee-queue';
import dummyJob from '../app/jobs/DummyJob';
import WelcomeEmailJob from '../app/jobs/WelcomeEmailJob';
import redisConfig from '../config/redis';

const jobs = [dummyJob, WelcomeEmailJob];

class Queue {
    constructor() {
        this.queues = {
            email: new beeQueue('email')
        }
        this.init();
    }

    init() {
        jobs.forEach(({key, handle}) => {
            this.queues[key] = {
                bee: new beeQueue(key, {
                    redis: redisConfig
                }),
                handle
            }
        })
    }

    add(queue, job) {
        return this.queues[queue].bee.createJob(job).save();
    }

    processQueue() {
        jobs.forEach(job => {
            const {bee, handle} = this.queues[job.key];
            bee.on('failed', this.handleFailed).process(handle);
        })
    }

    handleFailed(job, err) {
        if (process.env.NODE_ENV === 'development') {
            console.error(`Queue ${job.queue.name}: FAILED`, err);
        }
    }
}

export default new Queue();