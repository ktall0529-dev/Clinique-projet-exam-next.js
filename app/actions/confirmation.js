// app/actions/confirmation.js
"use server";

import pool from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function confirmAppointmentAction(appointmentId) {
    try {
        // Cette commande met à jour le statut du rendez-vous dans ta base de données
        // Assure-toi d'avoir une table 'appointments' avec une colonne 'status'
        await pool.execute(
            'UPDATE appointments SET status = "confirme" WHERE id = ?',
            [appointmentId]
        );

        // Cette ligne force Next.js à rafraîchir la liste des rendez-vous côté docteur
        revalidatePath('/dashboard/doctor/appointment');

        return { success: true };
    } catch (error) {
        console.error("Erreur lors de la confirmation du RDV :", error.message);
        return { error: "Impossible de confirmer le rendez-vous." };
    }
}