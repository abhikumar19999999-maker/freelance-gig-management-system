import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const gigsFile = path.join(__dirname, "../data/gigs.json");

class Gig {
    static getAllGigs() {
        if (!fs.existsSync(gigsFile)) {
            fs.writeFileSync(gigsFile, JSON.stringify([], null, 2));
        }

        const data = fs.readFileSync(gigsFile, "utf-8");
        return JSON.parse(data);
    }

    static saveGigs(gigs) {
        fs.writeFileSync(gigsFile, JSON.stringify(gigs, null, 2));
    }

    static findById(id) {
        const gigs = this.getAllGigs();
        return gigs.find(gig => gig.id === id);
    }

    static create(gigData) {
        const gigs = this.getAllGigs();
        const newGig = {
            id: uuidv4(),
            ...gigData,
            createdAt: new Date().toISOString()
        };

        gigs.push(newGig);
        this.saveGigs(gigs);
        return newGig;
    }

    static update(id, updatedData) {
        const gigs = this.getAllGigs();
        const index = gigs.findIndex(gig => gig.id === id);

        if (index === -1) return null;

        gigs[index] = {
            ...gigs[index],
            ...updatedData,
            id: gigs[index].id,
            createdBy: gigs[index].createdBy,
            createdAt: gigs[index].createdAt,
            updatedAt: new Date().toISOString()
        };

        this.saveGigs(gigs);
        return gigs[index];
    }

    static delete(id) {
        const gigs = this.getAllGigs();
        const index = gigs.findIndex(gig => gig.id === id);

        if (index === -1) return false;

        gigs.splice(index, 1);
        this.saveGigs(gigs);
        return true;
    }
}

export default Gig;
