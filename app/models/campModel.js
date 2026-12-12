import db from "../lib/db";




export const getAllCamps = async () => {
  const [rows] = await db.execute(
    "SELECT * FROM donation_camps ORDER BY camp_date DESC"
  );

  return rows;
};



// export const createCamp = async (camp) => {
//   const [result] = await db.execute(
//     `INSERT INTO donation_camps (
//       camp_name, organizer, camp_date, start_time, end_time,
//       venue, city, contact_person, contact_number,
//       expected_donors, description, image, status
//     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//     [
//       camp.campName,
//       camp.organizer,
//       camp.campDate,
//       camp.startTime,
//       camp.endTime,
//       camp.venue,
//       camp.city,
//       camp.contactPerson,
//       camp.contactNumber,
//       camp.expectedDonors,
//       camp.description,
//       camp.image,
//       camp.status,
//     ]
//   );

//   return result;
// };




// export const createCamp = async (camp) => {
//   const [result] = await db.execute(
//     `INSERT INTO donation_camps (
//       emp_id,
//       camp_name,
//       organizer,
//       camp_date,
//       start_time,
//       end_time,
//       venue,
//       city,
//       contact_person,
//       contact_number,
//       expected_donors,
//       description,
//       image,
//       status
//     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//     [
//       camp.emp_id || 0,
//       camp.campName,
//       camp.organizer,
//       camp.campDate,
//       camp.startTime,
//       camp.endTime,
//       camp.venue,
//       camp.city,
//       camp.contactPerson,
//       camp.contactNumber,
//       camp.expectedDonors,
//       camp.description,
//       camp.image || null,
//       camp.status || "Upcoming",
//     ]
//   );

//   return {
//     insertId: result.insertId,
//     affectedRows: result.affectedRows,
//   };
// };

export const createCamp = async (camp) => {
  const query = `
    INSERT INTO donation_camps (
      emp_id,
      camp_name,
      organizer,
      camp_date,
      start_time,
      end_time,
      venue,
      city,
      contact_person,
      contact_number,
      expected_donors,
      description,
      image,
      status
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    camp.emp_id,
    camp.camp_name,
    camp.organizer,
    camp.camp_date,
    camp.start_time,
    camp.end_time,
    camp.venue,
    camp.city,
    camp.contact_person,
    camp.contact_number,
    camp.expected_donors,
    camp.description ?? null,
    camp.image ?? null,
    camp.status,
  ];

  // console.log("SQL VALUES:", values);
  // console.log("SQL VALUES LENGTH:", values.length);

  const [result] = await db.execute(query, values);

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
