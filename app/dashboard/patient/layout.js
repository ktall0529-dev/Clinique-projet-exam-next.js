import Link from 'next/link';

export default function PatientLayout({ children }) {
    return (
        <div className="flex min-h-screen bg-slate-50">
            {/* SIDEBAR DE NAVIGATION */}
            <aside className="w-64 bg-white border-r border-slate-200 p-6 flex flex-col shadow-sm fixed h-full">
                <div className="mb-10 px-2">
                    <h2 className="text-xl font-black text-slate-800 italic">
                        Clinique<span className="text-pink-500">Express</span>
                    </h2>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Espace Patient</p>
                </div>

                <nav className="flex flex-col gap-4 flex-1">
                    <Link href="/dashboard/patient" className="flex items-center gap-3 p-4 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 hover:text-pink-500 transition-all">
                        <span>🏠</span> Accueil
                    </Link>
                    
                    <Link href="/dashboard/patient/my-appointments" className="flex items-center gap-3 p-4 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 hover:text-pink-500 transition-all text-sm">
                        <span>📅</span> Mes Consultations
                    </Link>

                    <Link href="/dashboard/patient/book" className="flex items-center gap-3 p-4 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 hover:text-pink-500 transition-all text-sm">
                        <span>➕</span> Prendre RDV
                    </Link>
                </nav>

                <div className="mt-auto border-t pt-6">
                    <Link href="/auth/login" className="flex items-center gap-3 p-4 rounded-2xl font-bold text-red-400 hover:bg-red-50 transition-all text-sm">
                        <span>🚪</span> Déconnexion
                    </Link>
                </div>
            </aside>

            {/* CONTENU DE LA PAGE */}
            <main className="flex-1 ml-64 p-8">
                {children}
            </main>
        </div>
    );
}