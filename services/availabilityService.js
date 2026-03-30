import db from '@/lib/db';

/**
 * Crée un nouveau créneau de disponibilité pour un médecin
 */
export async function createAvailability(doctorId, startTime, endTime) {
    const query = `
        INSERT INTO availabilities (doctor_id, start_time, end_time, is_booked) 
        VALUES (?, ?, ?, FALSE)
    `;
    const [result] = await db.execute(query, [doctorId, startTime, endTime]);
    return result.insertId;
}

/**
 * Récupère tous les créneaux d'un médecin spécifique
 */
export async function getDoctorAvailabilities(doctorId) {
    const query = `
        SELECT * FROM availabilities 
        WHERE doctor_id = ? 
        ORDER BY start_time ASC
    `;
    const [rows] = await db.execute(query, [doctorId]);
    return rows;
}