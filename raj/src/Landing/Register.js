import React from "react";

function Register() {
  return (
    <div>
      <h2>Register</h2>

      <form>
        <label>Name:</label><br />
        <input type="text" /><br /><br />

        <label>Email:</label><br />
        <input type="email" /><br /><br />

        <label>Password:</label><br />
        <input type="password" /><br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
