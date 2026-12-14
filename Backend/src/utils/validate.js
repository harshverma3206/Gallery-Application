module.exports = (email, password) => {
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
        return "Enter a valid email";
    if (typeof password !== "string" || password.length < 8)
        return "Password must be at least 8 characters";
    if (Buffer.byteLength(password) > 72)
        return "Password is too long";
    if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password))
        return "Password needs an uppercase letter, a lowercase letter and a number";
    return null;
};