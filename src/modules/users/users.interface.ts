export default interface IUser {
    name: string,
    email: string,
    password: string,
    isActive?: boolean,
    age: number,
    role?: string
}