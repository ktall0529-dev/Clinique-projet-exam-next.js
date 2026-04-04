import pool from '@/lib/db';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import Link from 'next/link'; // Import ajouté pour la navigation

export const revalidate = 0; // Force la mise à jour des données

export default async function DoctorDashboard() {
    const cookieStore = await cookies();
    const doctorId = cookieStore.get('user_id')?.value;
    const userRole = cookieStore.get('user_role')?.value;

    // 1. Sécurité : Vérification du rôle
    if (!doctorId || userRole !== 'doctor') {
        redirect('/auth/login');
    }

    // 2. Récupération des rendez-vous avec le statut de paiement
    const [appointments] = await pool.execute(`
        SELECT a.id, u.name as patient_name, a.appointment_date, a.status, a.patient_id, a.is_paid
        FROM appointments a 
        LEFT JOIN users u ON a.patient_id = u.id 
        WHERE a.doctor_id = ?
        ORDER BY a.appointment_date ASC
    `, [doctorId]);

    // 3. Action pour Accepter ou Refuser
    async function updateStatus(formData) {
        "use server";
        const id = formData.get('id');
        const pId = formData.get('patient_id');
        const newStatus = formData.get('status');
        
        const [aptData] = await pool.execute("SELECT appointment_date FROM appointments WHERE id = ?", [id]);
        const dateObj = new Date(aptData[0].appointment_date);
        
        const dateFr = dateObj.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
        const heureFr = dateObj.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

        await pool.execute("UPDATE appointments SET status = ? WHERE id = ?", [newStatus, id]);
        
        const icone = newStatus === 'confirme' ? '✅' : '❌';
        const actionLabel = newStatus === 'confirme' ? 'accepté' : 'refusé';
        const msg = `${icone} RDV ${actionLabel} : Votre consultation du ${dateFr} à ${heureFr} est ${newStatus}.`;
            
        await pool.execute("INSERT INTO notifications (user_id, message, is_read) VALUES (?, ?, 0)", [pId, msg]);

        revalidatePath('/dashboard/doctor/appointments');
    }

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-12">
            <div className="max-w-5xl mx-auto">
                <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-slate-800 tracking-tight italic">
                            Tableau de <span className="text-pink-500 underline">Bord</span>
                        </h1>
                        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em] mt-2">
                            Gestion des consultations • Clinique TALL
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* BOUTON AJOUTER UN CRÉNEAU - TON LIEN DE NAVIGATION */}
                        <Link 
                            href="/dashboard/doctor/add-slot"
                            className="bg-pink-500 hover:bg-slate-900 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] transition-all shadow-lg shadow-pink-200 active:scale-95"
                        >
                            + Ajouter une dispo
                        </Link>

                        <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-slate-100 hidden md:block">
                            <span className="text-pink-500 font-black text-xl">{appointments.length}</span> 
                            <span className="text-slate-400 text-[10px] font-black uppercase ml-2 tracking-widest">Demandes</span>
                        </div>
                    </div>
                </header>

                <div className="grid gap-6">
                    {appointments.length === 0 ? (
                        <div className="bg-white p-20 rounded-[3rem] text-center border border-dashed border-slate-200">
                            <p className="text-slate-300 font-bold italic">Aucun rendez-vous planifié.</p>
                        </div>
                    ) : (
                        appointments.map((apt) => (
                            <div key={apt.id} className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-pink-100/10 border border-transparent hover:border-pink-200 transition-all flex flex-col md:flex-row justify-between items-center gap-6 group">
                                <div className="flex items-center gap-6 w-full md:w-auto">
                                    <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg group-hover:scale-110 transition-transform">
                                        {apt.patient_name ? apt.patient_name[0].toUpperCase() : '?'}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3">
                                            <h3 className="text-xl font-extrabold text-slate-800">{apt.patient_name || "Patient Inconnu"}</h3>
                                            {apt.is_paid === 1 ? (
                                                <span className="bg-emerald-50 text-emerald-600 text-[9px] font-black px-2 py-0.5 rounded-md border border-emerald-100 uppercase">Payé</span>
                                            ) : (
                                                <span className="bg-slate-50 text-slate-400 text-[9px] font-black px-2 py-0.5 rounded-md border border-slate-200 uppercase">Non Payé</span>
                                            )}
                                        </div>
                                        <p className="text-slate-500 font-semibold text-sm mt-1">
                                            📅 {new Date(apt.appointment_date).toLocaleDateString('fr-FR')} 
                                            <span className="text-pink-400 mx-2">|</span> 
                                            ⏰ {new Date(apt.appointment_date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                                    <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase border-2 ${
                                        apt.status === 'confirme' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                                        apt.status === 'annule' ? 'bg-rose-50 text-rose-600 border-rose-100' : 
                                        'bg-amber-50 text-amber-600 border-amber-100'
                                    }`}>
                                        {apt.status}
                                    </span>

                                    {apt.status === 'en attente' && (
                                        <div className="flex gap-2">
                                            <form action={updateStatus}>
                                                <input type="hidden" name="id" value={apt.id} />
                                                <input type="hidden" name="patient_id" value={apt.patient_id} />
                                                <input type="hidden" name="status" value="confirme" />
                                                <button className="bg-slate-900 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl text-xs font-black transition-all shadow-lg active:scale-95">
                                                    Accepter
                                                </button>
                                            </form>
                                            <form action={updateStatus}>
                                                <input type="hidden" name="id" value={apt.id} />
                                                <input type="hidden" name="patient_id" value={apt.patient_id} />
                                                <input type="hidden" name="status" value="annule" />
                                                <button className="bg-white hover:bg-rose-500 hover:text-white text-slate-400 border border-slate-200 px-6 py-3 rounded-xl text-xs font-black transition-all active:scale-95">
                                                    Refuser
                                                </button>
                                            </form>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}