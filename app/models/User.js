
// import db from "@/lib/db";



// const User = {
//   // Get all users
//   async getAll() {
//     const [rows] = await db.query(
//       "SELECT id, full_name, email, mobile, role_id, status, created_at FROM users ORDER BY id DESC"
//     );
//     return rows;
//   },

//   // Get user by ID
//   async getById(id) {
//     const [rows] = await db.query(
//       "SELECT * FROM users WHERE id = ? LIMIT 1",
//       [id]
//     );
//     return rows[0];
//   },

//   // Get user by email
//   async getByEmail(email) {
//     const [rows] = await db.query(
//       "SELECT * FROM users WHERE email = ? LIMIT 1",
//       [email]
//     );
//     return rows[0];
//   },

//   // Create user
//   async create(data) {
//     const [result] = await db.query(
//       `INSERT INTO users
//       (full_name, email, mobile, password, gender, date_of_birth, role_id)
//       VALUES (?, ?, ?, ?, ?, ?, ?)`,
//       [
//         data.full_name,
//         data.email || null,
//         data.mobile || null,
//         data.password,
//         data.gender || null,
//         data.date_of_birth || null,
//         data.role_id || 2,
//       ]
//     );

//     return result.insertId;
//   },

//   // Update user
//   async update(id, data) {
//     const [result] = await db.query(
//       `UPDATE users SET
//       full_name = ?,
//       email = ?,
//       mobile = ?,
//       gender = ?,
//       date_of_birth = ?
//       WHERE id = ?`,
//       [
//         data.full_name,
//         data.email || null,
//         data.mobile || null,
//         data.gender || null,
//         data.date_of_birth || null,
//         id,
//       ]
//     );

//     return result.affectedRows > 0;
//   },

//   // Delete user
//   async delete(id) {
//     const [result] = await db.query(
//       "DELETE FROM users WHERE id = ?",
//       [id]
//     );

//     return result.affectedRows > 0;
//   },
// };

// export default User;



import db from "../lib/db";

const User = {
  async getByIdentifier(email) {
    const [rows] = await db.execute(
      `SELECT
        id,
        full_name,
        email,
        mobile,
        password,
        role,
        status
       FROM users
       WHERE email = ? OR mobile = ?
       LIMIT 1`,
      [email, email]
    );

    return rows[0] || null;
  },

  async updateLastLogin(id) {
    await db.execute(
      "UPDATE users SET last_login = NOW() WHERE id = ?",
      [id]
    );
  },
};

export default User;
