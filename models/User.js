import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const usersFile = path.join(__dirname, "../data/users.json");

class User {
    static getAllUsers() {
        if (!fs.existsSync(usersFile)) {
            fs.writeFileSync(usersFile, JSON.stringify([], null, 2));
        }

        const data = fs.readFileSync(usersFile, "utf-8");
        return JSON.parse(data);
    }

    static saveUsers(users) {
        fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
    }

    static findByEmail(email) {
        const normalizedEmail = email.trim().toLowerCase();
        const users = this.getAllUsers();
        return users.find(user => user.email === normalizedEmail);
    }

    static create(user) {
        const users = this.getAllUsers();
        users.push({ ...user, email: user.email.trim().toLowerCase() });
        this.saveUsers(users);
        return user;
    }
}

export default User;
