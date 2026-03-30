// app/dashboard/patient/book/page.js
import pool from '@/lib/db';

export default async function PatientBookPage() {
    // On récupère la liste des médecins pour que le patient puisse choisir
    // J'utilise 'name' car c'est ce qu'on a corrigé dans ton SQL tout à l'heure
    const [medecins] = await pool.execute(
        "SELECT id, name, role FROM users WHERE role = 'medecin'"
    );

    return (
        <div className="min-h-screen bg-pink-30 p-8">
            <div className="max-w-4xl mx-auto">
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-pink-600">Prendre un Rendez-vous</h1>
                    <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold">P</div>
                </header>

                <div className="grid gap-6">
                    {medecins.length === 0 ? (
                        <p className="text-slate-500 text-center bg-white p-10 rounded-xl shadow">
                            Aucun médecin n'est disponible pour le moment.
                        </p>
                    ) : (
                        medecins.map((doc) => (
                            <div key={doc.id} className="bg-white p-6 rounded-2xl shadow-sm border border-pink-100 flex flex-col md:flex-row justify-between items-center gap-4 hover:shadow-md transition">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-800">Dr. {doc.name}</h3>
                                    <p className="text-pink-400 font-medium italic">Médecin Généraliste</p>
                                </div>

                                <form className="flex flex-col sm:flex-row gap-3 items-end">
                                    <input 
                                        type="datetime-local" 
                                        className="px-4 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300 outline-none text-slate-700"
                                        required
                                    />
                                    <button 
                                        type="submit"
                                        className="bg-pink-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-pink-600 transition shadow-sm"
                                    >
                                        Réserver
                                    </button>
                                </form>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}