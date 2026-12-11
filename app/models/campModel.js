import db from "../lib/db";




export const getAllCamps = async () => {
  const [rows] = await db.execute(
    "SELECT * FROM donation_camps ORDER BY camp_date DESC"
  );

  return rows;
};



export const createCamp = async (camp) => {
  const [result] = await db.execute(
    `INSERT INTO donation_camps (
      camp_name, organizer, camp_date, start_time, end_time,
      venue, city, contact_person, contact_number,
      expected_donors, description, image, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      camp.campName,
      camp.organizer,
      camp.campDate,
      camp.startTime,
      camp.endTime,
      camp.venue,
      camp.city,
      camp.contactPerson,
      camp.contactNumber,
      camp.expectedDonors,
      camp.description,
      camp.image,
      camp.status,
    ]
  );

  return result;
};


export const getCampById = async (id) => {
  const [rows] = await db.execute(
    "SELECT * FROM donation_camps WHERE id = ?",
    [id]
  );

  return rows[0] || null;
};

export const updateCamp = async (id, camp) => {
  const [result] = await db.execute(
    `UPDATE donation_camps SET
      camp_name = ?,
      organizer = ?,
      camp_date = ?,
      start_time = ?,
      end_time = ?,
      venue = ?,
      city = ?,
      contact_person = ?,
      contact_number = ?,
      expected_donors = ?,
      description = ?,
      image = ?,
      status = ?
    WHERE id = ?`,
    [
      camp.campName,
      camp.organizer,
      camp.campDate,
      camp.startTime,
      camp.endTime,
      camp.venue,
      camp.city,
      camp.contactPerson,
      camp.contactNumber,
      camp.expectedDonors,
      camp.description,
      camp.image,
      camp.status,
      id,
    ]
  );

  return result;
};

export const deleteCamp = async (id) => {
  const [result] = await db.execute(
    "DELETE FROM donation_camps WHERE id = ?",
    [id]
  );

  return result;
};
