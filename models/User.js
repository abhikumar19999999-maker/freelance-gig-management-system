import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const usersFile = path.join(__dirname, "../data/users.json");

class User {
    // Get all users
    static getAllUsers() {
        if (!fs.existsSync(usersFile)) {
            fs.writeFileSync(usersFile, JSON.stringify([]));
        }

        const data = fs.readFileSync(usersFile, "utf-8");
        return JSON.parse(data);
    }

    // Save users
    static saveUsers(users) {
        fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
    }

    // Find user by email
    static findByEmail(email) {
        const users = this.getAllUsers();
        return users.find(user => user.email === email);
    }

    // Add new user
    static create(user) {
        const users = this.getAllUsers();
        users.push(user);
        this.saveUsers(users);
        return user;
    }
}

export default User;