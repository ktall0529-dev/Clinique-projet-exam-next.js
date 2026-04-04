import pool from '@/lib/db';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createAppointmentAction } from '@/app/actions/appointment';

export const revalidate = 0; // TRÈS IMPORTANT : Empêche le cache de bloquer l'affichage

export default async function BookPage() {
    const cookieStore = await cookies();
    const patientId = cookieStore.get('user_id')?.value;
    if (!patientId) redirect('/auth/login');

    // On récupère les créneaux que le docteur vient de créer
    const [slots] = await pool.execute(`
        SELECT av.id, av.start_time, u.name as doctor_name 
        FROM availabilities av 
        JOIN users u ON av.doctor_id = u.id 
        WHERE av.is_booked = 0 
        ORDER BY av.start_time ASC
    `);

    return (
        <div className="min-h-screen bg-slate-50 p-8">
            <div className="max-w-2xl mx-auto bg-white rounded-[3rem] shadow-xl p-12 border border-slate-50">
                <h1 className="text-3xl font-black text-slate-800 mb-8">Réserver une <span className="text-pink-500">Consultation</span></h1>
                
                {slots.length === 0 ? (
                    <div className="bg-rose-50 p-10 rounded-[2rem] text-center border border-rose-100">
                        <p className="text-rose-500 font-black uppercase text-xs tracking-widest">Aucun créneau disponible. Le docteur doit en ajouter.</p>
                    </div>
                ) : (
                    <form action={createAppointmentAction} className="space-y-6">
                        <input type="hidden" name="patient_id" value={patientId} />
                        <select name="availability_id" required className="w-full p-5 bg-slate-50 rounded-2xl font-black text-slate-700 outline-none border-2 border-transparent focus:border-pink-300 transition-all">
                            <option value="">-- Choisir un créneau --</option>
                            {slots.map(s => (
                                <option key={s.id} value={s.id}>
                                    Dr. {s.doctor_name} - {new Date(s.start_time).toLocaleString('fr-FR')}
                                </option>
                            ))}
                        </select>
                        <button type="submit" className="w-full bg-pink-500 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-pink-100 hover:bg-slate-900 transition-all">
                            Valider le rendez-vous
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}