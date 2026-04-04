import pool from '@/lib/db';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export default async function AddSlotPage() {
    const cookieStore = await cookies();
    const doctorId = cookieStore.get('user_id')?.value;

    // Si pas de session, retour au login
    if (!doctorId) redirect('/auth/login');

    async function addSlotAction(formData) {
        'use server';
        const startTime = formData.get('start_time');
        const docId = formData.get('doc_id');

        try {
            // Insertion du nouveau créneau
            await pool.execute(
                `INSERT INTO availabilities (doctor_id, start_time, end_time, is_booked) 
                 VALUES (?, ?, DATE_ADD(?, INTERVAL 1 HOUR), 0)`,
                [docId, startTime, startTime]
            );
            
            // On force Next.js à rafraîchir les pages pour voir le changement
            revalidatePath('/dashboard/patient/book');
            revalidatePath('/dashboard/doctor/appointments');
        } catch (e) {
            console.error("Erreur SQL lors de l'ajout :", e);
        }
        
        redirect('/dashboard/doctor/appointments');
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
                <h1 className="text-2xl font-black text-slate-800 mb-2 italic">Nouveau <span className="text-pink-500">Créneau</span></h1>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-8">Espace Docteur</p>

                <form action={addSlotAction} className="space-y-6">
                    {/* CRITIQUE : Cet ID est envoyé de manière invisible */}
                    <input type="hidden" name="doc_id" value={doctorId} />
                    
                    <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-2">Date et Heure du RDV</label>
                        <input 
                            type="datetime-local" 
                            name="start_time" 
                            required 
                            className="w-full bg-transparent font-bold text-slate-700 outline-none focus:text-pink-500 transition-colors"
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-pink-500 transition-all shadow-lg active:scale-95"
                    >
                        Enregistrer la disponibilité
                    </button>
                </form>
            </div>
        </div>
    );
}