import Database from "@tauri-apps/plugin-sql"
import User from "../models/User";

export default class App {
    static #instancePromise: Promise<App>
    private _db: Database;

    private constructor(db: Database) {
        this._db = db
    }

    static async #init(): Promise<App> {
        const db = await Database.load("sqlite:set.db")
        return new App(db)
    }

    public static getInstance(): Promise<App> {
        if (!App.#instancePromise) {
            App.#instancePromise = App.#init()
        }

        return App.#instancePromise
    }

    public async authenticate({ name, password }: User) {
        const result = await this._db.select<[{ name: string }]>("SELECT name FROM users WHERE name = $1 AND password = $2", [name, password])

        return result.length > 0
    }
}
