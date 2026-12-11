
const getTickets = (req, res) => {
    const tickets = req.app.locals.data.tickets;
    res.status(200).json(tickets);
};

const getTicketById = (req, res) => {
    const tickets = req.app.locals.data.tickets;

    const ticket = tickets.find(t => t.id === Number(req.params.id));

    if (!ticket) {
        return res.status(404).json({ message: 'Ticket not found' });
    }

    res.status(200).json(ticket);
};

const addTicket = (req, res) => {
    const { userId, eventId, quantity, status } = req.body;

    const data = req.app.locals.data;

    if (userId === undefined || eventId === undefined ||
        quantity === undefined || !status) {
        return res.status(400).json({ message: 'All ticket fields are required' });
    }

    if (!Number.isInteger(Number(userId)) ||
        !Number.isInteger(Number(eventId)) ||
        !Number.isInteger(Number(quantity)) ||
        Number(quantity) <= 0 ||
        !['booked', 'cancelled'].includes(status)) {
        return res.status(400).json({ message: 'Invalid ticket details' });
    }

    const user = data.users.find(u => u.id === Number(userId));
    const event = data.events.find(e => e.id === Number(eventId));

    if (!user) {
        return res.status(400).json({ message: 'User does not exist' });
    }

    if (!event) {
        return res.status(400).json({ message: 'Event does not exist' });
    }

    if (status === 'booked') {
        const bookedTickets = data.tickets
            .filter(t => t.eventId === event.id && t.status === 'booked')
            .reduce((total, t) => total + t.quantity, 0);

        if (bookedTickets + Number(quantity) > event.capacity) {
            return res.status(400).json({ message: 'Event capacity exceeded' });
        }
    }

    const newTicket = {
        id: data.tickets.length
            ? Math.max(...data.tickets.map(t => t.id)) + 1
            : 1,
        userId: Number(userId),
        eventId: Number(eventId),
        quantity: Number(quantity),
        status
    };

    data.tickets.push(newTicket);

    res.status(201).json(newTicket);
};

const updateTicket = (req, res) => {
    const data = req.app.locals.data;

    const ticket = data.tickets.find(t => t.id === Number(req.params.id));

    if (!ticket) {
        return res.status(404).json({ message: 'Ticket not found' });
    }

    const { userId, eventId, quantity, status } = req.body;

    if (userId === undefined || eventId === undefined ||
        quantity === undefined || !status) {
        return res.status(400).json({ message: 'All ticket fields are required' });
    }

    if (!Number.isInteger(Number(userId)) ||
        !Number.isInteger(Number(eventId)) ||
        !Number.isInteger(Number(quantity)) ||
        Number(quantity) <= 0 ||
        !['booked', 'cancelled'].includes(status)) {
        return res.status(400).json({ message: 'Invalid ticket details' });
    }

    const user = data.users.find(u => u.id === Number(userId));
    const event = data.events.find(e => e.id === Number(eventId));

    if (!user) {
        return res.status(400).json({ message: 'User does not exist' });
    }

    if (!event) {
        return res.status(400).json({ message: 'Event does not exist' });
    }

    if (status === 'booked') {
        const otherBookedTickets = data.tickets
            .filter(t => t.eventId === event.id &&
                t.status === 'booked' && t.id !== ticket.id)
            .reduce((total, t) => total + t.quantity, 0);

        if (otherBookedTickets + Number(quantity) > event.capacity) {
            return res.status(400).json({ message: 'Event capacity exceeded' });
        }
    }

    ticket.userId = Number(userId);
    ticket.eventId = Number(eventId);
    ticket.quantity = Number(quantity);
    ticket.status = status;

    res.status(200).json(ticket);
};

const deleteTicket = (req, res) => {
    const tickets = req.app.locals.data.tickets;

    const index = tickets.findIndex(t => t.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: 'Ticket not found' });
    }

    tickets.splice(index, 1);

    res.status(200).json({ message: 'Ticket deleted successfully' });
};

module.exports = {
    getTickets,
    getTicketById,
    addTicket,
    updateTicket,
    deleteTicket
};
