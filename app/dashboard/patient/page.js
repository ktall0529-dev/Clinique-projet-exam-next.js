import Link from 'next/link';

export default function PatientDashboard() {
    return (
        <div className="min-h-screen bg-slate-50 p-8 flex items-center">
            <div className="max-w-4xl mx-auto w-full">
                <header className="mb-12 text-center md:text-left">
                    <h1 className="text-4xl font-black text-slate-800 italic">
                        Espace <span className="text-pink-500 underline">Patient</span>
                    </h1>
                    <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-2">Bienvenue dans votre gestionnaire de santé</p>
                </header>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* CARTE 1 : HISTORIQUE (C'est ici que tu verras tes anciens RDV) */}
                    <Link href="/dashboard/patient/my-appointments" className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all group">
                        <div className="w-16 h-16 bg-pink-50 rounded-3xl flex items-center justify-center mb-6 group-hover:bg-pink-500 transition-colors">
                            <span className="text-3xl group-hover:scale-110 transition-transform">📅</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800">Mes Consultations</h2>
                        <p className="text-slate-400 font-medium mt-3 leading-relaxed">Retrouvez l'historique de vos soins et effectuez vos paiements en attente.</p>
                        <div className="mt-6 text-pink-500 font-black text-[10px] uppercase tracking-widest">Accéder à la liste →</div>
                    </Link>

                    {/* CARTE 2 : RÉSERVATION (Uniquement pour les nouveaux créneaux) */}
                    <Link href="/dashboard/patient/book" className="bg-slate-900 p-10 rounded-[3rem] shadow-xl hover:shadow-pink-200 hover:-translate-y-2 transition-all group border-b-8 border-pink-500">
                        <div className="w-16 h-16 bg-slate-800 rounded-3xl flex items-center justify-center mb-6 group-hover:bg-pink-500 transition-colors">
                            <span className="text-3xl">➕</span>
                        </div>
                        <h2 className="text-2xl font-black text-white">Prendre Rendez-vous</h2>
                        <p className="text-slate-400 font-medium mt-3 leading-relaxed">Consultez les disponibilités de votre médecin et réservez en un clic.</p>
                        <div className="mt-6 text-pink-400 font-black text-[10px] uppercase tracking-widest">Voir les créneaux →</div>
                    </Link>
                </div>
            </div>
        </div>
    );
}