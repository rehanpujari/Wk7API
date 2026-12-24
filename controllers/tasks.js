import Task from "../models/Task.js";

const reply = (res, task) => (task ? res.json(task) : res.status(404).json({ message: "Task not found" }));

export default {
    async list({ query: { status } }, res) {
        const filter = status ? { status: String(status) } : {};
        res.json(await Task.find(filter).sort("-createdAt"));
    },

    async create({ body }, res) {
        res.status(201).json(await Task.create(body));
    },

    async show({ params }, res) {
        reply(res, await Task.findById(params.id));
    },

    async update({ params, body }, res) {
        const task = await Task.findById(params.id);
        if (task) await task.set(body ?? {}).save();
        reply(res, task);
    },

    async remove({ params }, res) {
        const task = await Task.findByIdAndDelete(params.id);
        task ? res.sendStatus(204) : reply(res, task);
    },
};



