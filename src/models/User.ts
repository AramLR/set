export default class User {
    private _name: string
    private _password: string

    constructor(name: string, password: string) {
        this._name = name
        this._password = password
    }

    public get name() {
        return this._name
    }

    public get password() {
        return this._password
    }

    public set name(newName: string) {
        this._name = newName
    }
}
