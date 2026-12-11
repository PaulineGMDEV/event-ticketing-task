
const getEvents = (req, res) => {
    const events = req.app.locals.data.events;
    res.status(200).json(events);
};

const getEventById = (req, res) => {
    const events = req.app.locals.data.events;

    const event = events.find(e => e.id === Number(req.params.id));

    if (!event) {
        return res.status(404).json({ message: 'Event not found' });
    }

    res.status(200).json(event);
};

const addEvent = (req, res) => {
    const { title, venue, date, price, capacity } = req.body;

    if (!title || !venue || !date || price === undefined || capacity === undefined) {
        return res.status(400).json({ message: 'All event fields are required' });
    }

    if (Number(price) < 0 || Number(capacity) <= 0 ||
        !Number.isFinite(Number(price)) || !Number.isInteger(Number(capacity))) {
        return res.status(400).json({ message: 'Invalid price or capacity' });
    }

    const events = req.app.locals.data.events;

    const newEvent = {
        id: events.length ? Math.max(...events.map(e => e.id)) + 1 : 1,
        title,
        venue,
        date,
        price: Number(price),
        capacity: Number(capacity)
    };

    events.push(newEvent);

    res.status(201).json(newEvent);
};

const updateEvent = (req, res) => {
    const events = req.app.locals.data.events;

    const event = events.find(e => e.id === Number(req.params.id));

    if (!event) {
        return res.status(404).json({ message: 'Event not found' });
    }

    const { title, venue, date, price, capacity } = req.body;

    if (!title || !venue || !date || price === undefined || capacity === undefined) {
        return res.status(400).json({ message: 'All event fields are required' });
    }

    if (Number(price) < 0 || Number(capacity) <= 0 ||
        !Number.isFinite(Number(price)) || !Number.isInteger(Number(capacity))) {
        return res.status(400).json({ message: 'Invalid price or capacity' });
    }

    event.title = title;
    event.venue = venue;
    event.date = date;
    event.price = Number(price);
    event.capacity = Number(capacity);

    res.status(200).json(event);
};

const deleteEvent = (req, res) => {
    const events = req.app.locals.data.events;

    const index = events.findIndex(e => e.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: 'Event not found' });
    }

    events.splice(index, 1);

    res.status(200).json({ message: 'Event deleted successfully' });
};

module.exports = {
    getEvents,
    getEventById,
    addEvent,
    updateEvent,
    deleteEvent
};
