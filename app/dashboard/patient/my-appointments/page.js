import pool from '@/lib/db';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function MyAppointmentsPage() {
    const cookieStore = await cookies();
    const patientId = cookieStore.get('user_id')?.value;

    if (!patientId) redirect('/auth/login');

    // Récupération des rendez-vous du patient 
    // MODIFICATION : On force la jointure sur l'ID du docteur ET le rôle 'doctor'
    const [appointments] = await pool.execute(`
        SELECT 
            a.id, 
            a.appointment_date, 
            a.status, 
            a.is_paid, 
            u.name as doctor_name 
        FROM appointments a 
        JOIN users u ON a.doctor_id = u.id 
        WHERE a.patient_id = ? AND u.role = 'doctor'
        ORDER BY a.appointment_date DESC
    `, [patientId]);

    return (
        <div className="min-h-screen bg-slate-50 p-8">
            <div className="max-w-4xl mx-auto">
                <header className="mb-10 text-center md:text-left">
                    <h1 className="text-3xl font-black text-slate-800 italic">
                        Mes <span className="text-pink-500 underline">Consultations</span>
                    </h1>
                </header>

                <div className="grid gap-6">
                    {appointments.length === 0 ? (
                        <div className="bg-white p-12 rounded-[2.5rem] text-center border border-dashed border-slate-200">
                            <p className="text-slate-400 font-bold italic">Aucun rendez-vous pour le moment.</p>
                            <Link href="/dashboard/patient/book" className="text-pink-500 font-black mt-4 inline-block hover:underline">Prendre rendez-vous</Link>
                        </div>
                    ) : (
                        appointments.map((apt) => (
                            <div key={apt.id} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-14 bg-gradient-to-br from-slate-700 to-slate-900 text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-lg">
                                        {/* Sécurité : on vérifie que doctor_name existe avant de prendre l'initiale */}
                                        {apt.doctor_name ? apt.doctor_name[0].toUpperCase() : 'D'}
                                    </div>
                                    <div>
                                        <h3 className="font-extrabold text-slate-800">
                                            Dr. {apt.doctor_name || "Médecin"}
                                        </h3>
                                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">
                                            {new Date(apt.appointment_date).toLocaleString('fr-FR', {
                                                day: '2-digit',
                                                month: '2-digit',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    {/* Statut du RDV */}
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase ${
                                        apt.status === 'confirme' ? 'bg-emerald-100 text-emerald-600' : 
                                        apt.status === 'annule' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                                    }`}>
                                        {apt.status}
                                    </span>

                                    {/* LOGIQUE DE PAIEMENT */}
                                    {apt.status === 'confirme' ? (
                                        apt.is_paid === 1 ? (
                                            <span className="bg-slate-100 text-slate-500 px-6 py-2 rounded-xl text-[10px] font-black uppercase">✅ Payé</span>
                                        ) : (
                                            <Link 
                                                href={`/dashboard/patient/checkout/${apt.id}`}
                                                className="bg-pink-500 hover:bg-slate-900 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all shadow-lg shadow-pink-100 active:scale-95"
                                            >
                                                Régler 5000 FCFA
                                            </Link>
                                        )
                                    ) : null}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}