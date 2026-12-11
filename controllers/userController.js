
const getUsers = (req, res) => {
    const users = req.app.locals.data.users;
    res.status(200).json(users);
};

const getUserById = (req, res) => {
    const users = req.app.locals.data.users;

    const user = users.find(u => u.id === Number(req.params.id));

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json(user);
};

const addUser = (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: 'Name and email are required' });
    }

    const users = req.app.locals.data.users;

    const newUser = {
        id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json(newUser);
};

const updateUser = (req, res) => {
    const users = req.app.locals.data.users;

    const user = users.find(u => u.id === Number(req.params.id));

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: 'Name and email are required' });
    }

    user.name = name;
    user.email = email;

    res.status(200).json(user);
};

const deleteUser = (req, res) => {
    const users = req.app.locals.data.users;

    const index = users.findIndex(u => u.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    users.splice(index, 1);

    res.status(200).json({ message: 'User deleted successfully' });
};

module.exports = {
    getUsers,
    getUserById,
    addUser,
    updateUser,
    deleteUser
};
