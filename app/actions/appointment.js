'use server';

import pool from '@/lib/db';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export async function createAppointmentAction(formData) {
    const patientId = formData.get('patient_id');
    const availabilityId = formData.get('availability_id');
    const reason = formData.get('reason') || 'Consultation standard';

    if (!patientId || !availabilityId) {
        return { error: "Veuillez choisir un créneau." };
    }

    try {
        // 1. On récupère les infos du créneau choisi
        const [slots] = await pool.execute(
            'SELECT doctor_id, start_time FROM availabilities WHERE id = ?',
            [availabilityId]
        );

        if (slots.length === 0) return { error: "Ce créneau n'existe plus." };
        const slot = slots[0];

        // 2. On crée le rendez-vous officiel
        // IMPORTANT : On met status = 'confirme' pour que le bouton de paiement apparaisse direct
        await pool.execute(
            `INSERT INTO appointments (patient_id, doctor_id, appointment_date, status, is_paid) 
             VALUES (?, ?, ?, 'confirme', 0)`,
            [patientId, slot.doctor_id, slot.start_time]
        );

        // 3. On "ferme" le créneau pour qu'il disparaisse de la liste
        await pool.execute(
            'UPDATE availabilities SET is_booked = 1 WHERE id = ?',
            [availabilityId]
        );

        // 4. On rafraîchit les données pour que l'interface soit à jour
        revalidatePath('/dashboard/patient/book');
        revalidatePath('/dashboard/patient/my-appointments');
        revalidatePath('/'); // Rafraîchit aussi la page d'accueil !

    } catch (error) {
        console.error("Erreur Reservation:", error);
        return { error: "Erreur technique lors de la réservation." };
    }

    // 5. Direction la caisse !
    redirect('/dashboard/patient/my-appointments');
}