import { executeQuery } from "../db/database.js";

console.log("User Controllers");

export const getAll = async (req, res) => {
    const users = await executeQuery("select * from users");
    console.log("users =>", users);
    res.json({"data": users});
}

export const store = async (req, res) => {
    const user = await executeQuery("insert into users (name) values(?)", [req.body.name]);
    if (user.affectedRows) {
        return res.status(201).json({data: "User Created"});    
    }
    console.log("user created", user);
    res.status(500).json("something went wrong");
}

export  const getById = async (req, res) => {
    const { id } = req.params;
    const user = await executeQuery("select * from users where id = ?", [id]);
    console.log("id", id);
    // const user = users.filter(user => user.id == id);
    console.log(user);
    if (user.length) {
        return res.json({"data": user[0]});
    }
    res.status(404).json({"data": "user not found"});
}

export const update = async (req, res) => {
    const { id } = req.params;
    console.log("id", id);

    const user = await executeQuery("update users set name = ? where id = ?", [req.body.name, id]);
    console.log(user);

    if (user.affectedRows) {
        return res.json({"data": "user updated"});
    }
    res.status(404).json({"data": "user not found"});
}

export const remove = async (req, res) => {
    const { id } = req.params;
    console.log("id", id);

    const user = await executeQuery("delete from users where id = ?", [id]);
    console.log(user);

    if (user.affectedRows) {
        return res.json({"data": "user deleted"});
    }
    res.status(404).json({"data": "user not found"});
}
