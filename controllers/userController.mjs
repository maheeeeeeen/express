import fs from "fs";

const data = JSON.parse(fs.readFileSync("./data/data.json", "utf-8"));
let users = data.users;

// get users by id
let UserById = (req, res) => {
  const id = req.params.id;
  const userData = users.find((item, index) => {
    return item.id == id;
  });
  if (!userData) {
    res.status(404).json({ message: "no products found." });
  } else {
    res.status(200).json({ message: "product found!", users: userData });
  }
};

// user search by country name
let UserBySearch = (req, res) => {
    const country = req.query.country;
    if (!country) {
      res
        .status(200)
        .json({ message: "showing all country's users", users: users });
    } else {
      const usersByCountry = users.filter((item, index) => {
        return item.address.country == country;
      });
      if (usersByCountry.length > 0) {
        res
          .status(200)
          .json({ message: "showing country's users", usersByCountry });
      } else {
        res.status(200).json({ message: "no country found" });
      }
    }
  };

// add
let AddUser = (req, res) => {
  try {
    let user = req.body;
    console.log(user);
    if (user) {
      console.log(user);
      users.push(user);
      res
        .status(200)
        .json({ message: `User added successfully`, addedUser: user });
    } else {
      res
        .status(400)
        .json({ message: `User details are required to add the user.` });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: `Internal server error: ${error}` });
  }
};

// delete
let DeleteUser = (req, res) => {
  try {
    let id = req.params.id;
    if (!isNaN(id)) {
      if (id >= 0 && id <= 200) {
        users = users.filter((item, index) => {
          return item.id != id;
        });
        res.status(200).json({ message: `User deleted successfully` });
      } else {
        res.status(400).json({ message: `User id does not exits.` });
      }
    } else {
      res.status(400).json({ message: `User id must be an integer.` });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: `internal server error: ${error}` });
  }
};

// update
let UpdateUser = (req, res) => {
  try {
    const id = req.params.id;
    let user = req.body;
    if (user && id) {
      let userIndex = 0;
      let checkUser = users.find((item, index) => {
        if (item.id == id) {
          userIndex = index;
          return item;
        }
      });
      if (checkUser) {
        users[userIndex] = user;
        res
          .status(200)
          .json({ message: "User updated successfully.", updatedUser: user });
      } else {
        res.status(404).json({ message: "User not found." });
      }
    } else {
      res
        .status(404)
        .json({ message: "User details are required to update the user." });
    }
  } catch (error) {
    res.status(404).json({ message: `Internal Server Error: ${error}` });
  }
};

let userController = {
  UserById,
  UserBySearch,  
  AddUser,
  DeleteUser,
  UpdateUser,
};

export default userController;
