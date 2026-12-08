import db from "../lib/db";



export const createDonor = async (donor) => {
  const [result] = await db.execute(
    `INSERT INTO donors (
      full_name, gender, dob, blood_group, phone,
      email, city, address, weight, last_donation,
      health_condition, donor_image, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      donor.fullName,
      donor.gender,
      donor.dob,
      donor.bloodGroup,
      donor.phone,
      donor.email,
      donor.city,
      donor.address,
      donor.weight,
      donor.lastDonation || null,
      donor.healthCondition,
      donor.donorImage,
      "Pending",
    ]
  );

  return result;
};

export const getAllDonors = async () => {
  const [rows] = await db.execute(
    "SELECT * FROM donors ORDER BY created_at DESC"
  );

  return rows;
};

export const getDonorById = async (id) => {
  const [rows] = await db.execute(
    "SELECT * FROM donors WHERE id = ?",
    [id]
  );

  return rows[0] || null;
};

export const updateDonor = async (id, donor) => {
  const [result] = await db.execute(
    `UPDATE donors SET
      full_name = ?,
      gender = ?,
      dob = ?,
      blood_group = ?,
      phone = ?,
      email = ?,
      city = ?,
      address = ?,
      weight = ?,
      last_donation = ?,
      health_condition = ?,
      donor_image = ?,
      status = ?
    WHERE id = ?`,
    [
      donor.fullName,
      donor.gender,
      donor.dob,
      donor.bloodGroup,
      donor.phone,
      donor.email,
      donor.city,
      donor.address,
      donor.weight,
      donor.lastDonation || null,
      donor.healthCondition,
      donor.donorImage,
      donor.status,
      id,
    ]
  );

  return result;
};

export const deleteDonor = async (id) => {
  const [result] = await db.execute(
    "DELETE FROM donors WHERE id = ?",
    [id]
  );

  return result;
};
