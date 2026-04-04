import Link from 'next/link';
import pool from '@/lib/db';

export const revalidate = 0; // Force la mise à jour des données à chaque chargement

export default async function HomePage() {
  let availableSlots = [];
  
  try {
    // Requête simplifiée pour garantir l'affichage des créneaux de test
    const [rows] = await pool.execute(`
      SELECT 
        av.start_time as slot_datetime, 
        u.name as doctor_name
      FROM availabilities av
      JOIN users u ON av.doctor_id = u.id
      WHERE av.is_booked = 0 
      AND u.role = 'doctor'
      ORDER BY av.start_time ASC
      LIMIT 3
    `);
    availableSlots = rows as any[];
  } catch (error) {
    console.error("Erreur SQL page accueil:", error);
  }

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      <header className="px-6 py-5 flex justify-between items-center border-b sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-pink-500 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-pink-200">T</div>
          <span className="text-2xl font-black text-slate-800 tracking-tighter">Clinique <span className="text-pink-500 italic">TALL</span></span>
        </div>
        <div className="flex gap-4">
          <Link href="/auth/login" className="px-5 py-2 border-2 border-pink-100 rounded-xl hover:bg-pink-50 text-pink-500 text-sm font-black transition-all">
            Connexion
          </Link>
          <Link href="/auth/register" className="px-5 py-2 bg-pink-500 text-white rounded-xl hover:bg-slate-900 text-sm font-black transition-all shadow-lg shadow-pink-100">
            S'inscrire
          </Link>
        </div>
      </header>

      <main className="flex-grow">
        <section className="bg-gradient-to-b from-pink-50/50 to-white py-24 px-6 text-center">
          <h1 className="text-6xl font-black mb-6 text-slate-900 tracking-tighter leading-none">
            Espace Santé <span className="text-pink-500 italic underline decoration-pink-200 underline-offset-8">Connecté</span>
          </h1>
          <p className="text-slate-500 mb-12 max-w-xl mx-auto font-bold text-lg leading-relaxed">
            Prenez rendez-vous avec nos spécialistes, payez en ligne et suivez vos consultations en toute simplicité.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/auth/register" className="bg-slate-900 text-white px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-pink-500 transition-all shadow-2xl active:scale-95">
              Je suis un Patient
            </Link>
            <Link href="/auth/login" className="bg-white border-2 border-slate-100 px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest text-xs hover:border-pink-500 hover:text-pink-500 transition-all text-slate-500 active:scale-95">
              Accès Médecin
            </Link>
          </div>
        </section>

        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* CARTE DISPONIBILITÉS */}
            <div className="p-10 border rounded-[3rem] bg-white shadow-2xl shadow-pink-500/5 border-pink-50">
              <div className="text-pink-500 text-3xl mb-8 bg-pink-50 w-16 h-16 rounded-3xl flex items-center justify-center">👨‍⚕️</div>
              <h3 className="text-2xl font-black mb-6 text-slate-800 tracking-tight">Disponibilités</h3>
              <div className="space-y-4">
                {availableSlots.length > 0 ? (
                  availableSlots.map((slot, i) => (
                    <div key={i} className="border-l-4 border-pink-500 pl-5 py-3 bg-slate-50 rounded-r-2xl">
                      <p className="text-sm font-black text-slate-800 tracking-tight">Dr. {slot.doctor_name}</p>
                      <p className="text-[10px] text-pink-500 font-black uppercase tracking-widest mt-1">
                        {new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'}).format(new Date(slot.slot_datetime))}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400 italic font-medium py-4">Aucun créneau libre pour le moment.</p>
                )}
              </div>
              <Link href="/auth/login" className="block text-center mt-10 text-[10px] text-pink-500 font-black uppercase tracking-[0.2em] hover:bg-pink-50 py-4 rounded-2xl transition-all border border-dashed border-pink-200">
                Prendre rendez-vous →
              </Link>
            </div>

            {/* CARTE PAIEMENT SÉCURISÉ */}
            <div className="p-10 border rounded-[3rem] bg-slate-900 text-white shadow-2xl shadow-slate-900/20 border-slate-800">
              <div className="text-emerald-400 text-3xl mb-8 bg-slate-800 w-16 h-16 rounded-3xl flex items-center justify-center">💳</div>
              <h3 className="text-2xl font-black mb-6 tracking-tight">Paiement Sécurisé</h3>
              <p className="text-slate-400 text-sm font-bold leading-relaxed mb-10">
                Gagnez du temps en réglant vos consultations à l'avance. Un justificatif de paiement est généré automatiquement.
              </p>
              <Link 
                href="/auth/login?redirect=/dashboard/patient/my-appointments" 
                className="block text-center text-[10px] text-pink-400 font-black uppercase tracking-[0.2em] hover:text-white transition-all py-4 border border-dashed border-slate-700 rounded-2xl hover:border-pink-500"
              >
                Se connecter pour payer
              </Link>
            </div>

            {/* CARTE VIDÉO (Bientôt) */}
            <div className="p-10 border rounded-[3rem] bg-white opacity-70 grayscale">
              <div className="text-blue-500 text-3xl mb-8 bg-blue-50 w-16 h-16 rounded-3xl flex items-center justify-center">📱</div>
              <h3 className="text-2xl font-black mb-6 text-slate-800 tracking-tight">Vidéo</h3>
              <p className="text-slate-400 text-sm font-bold leading-relaxed">
                Bientôt disponible : Consultez vos médecins en vidéo depuis n'importe où.
              </p>
              <div className="mt-10 text-[10px] text-slate-300 font-black uppercase tracking-[0.2em] text-center py-4 border border-dashed border-slate-100 rounded-2xl">
                En développement
              </div>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}