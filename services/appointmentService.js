import db from '@/lib/db';

export async function getPendingAppointments(doctorId) {
    const query = `
        SELECT a.*, u.name as patient_name, u.email as patient_email, av.start_time 
        FROM appointments a
        JOIN users u ON a.patient_id = u.id
        JOIN availabilities av ON a.availability_id = av.id
        WHERE a.doctor_id = ? AND a.status = 'pending'
    `;
    const [rows] = await db.execute(query, [doctorId]);
    return rows;
}

export async function confirmAppointment(appointmentId) {
    await db.execute(
        "UPDATE appointments SET status = 'confirmed' WHERE id = ?",
        [appointmentId]
    );
}