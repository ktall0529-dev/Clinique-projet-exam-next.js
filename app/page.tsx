import Link from 'next/link';
import pool from '@/lib/db';

export default async function HomePage() {
  let availableSlots = [];
  
  try {
    const [rows] = await pool.execute(`
      SELECT 
        av.start_time as slot_datetime, 
        u.name as doctor_name
      FROM availabilities av
      JOIN users u ON av.doctor_id = u.id
      WHERE av.is_booked = FALSE 
      AND u.role = 'doctor' 
      AND av.start_time > NOW()
      ORDER BY av.start_time ASC
      LIMIT 3
    `);
    availableSlots = rows as any[];
  } catch (error) {
    console.error("Erreur SQL page accueil:", error);
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="px-6 py-4 flex justify-between items-center border-b sticky top-0 bg-white z-50">
        <div className="flex items-center gap-2">
          {/* LOGO : bg-pink-500 */}
          <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center text-white font-bold">T</div>
          <span className="text-xl font-bold text-slate-800">Clinique TALL</span>
        </div>
        <div className="flex gap-4">
          <Link href="/auth/login" className="px-4 py-2 border border-pink-300 rounded-md hover:bg-pink-30 hover:text-pink-500 text-sm font-medium transition">
            Connexion
          </Link>
          {/* BOUTON : bg-pink-500 */}
          <Link href="/auth/register" className="px-4 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-600 text-sm font-medium transition">
            S'inscrire
          </Link>
        </div>
      </header>

      <main className="flex-grow">
        {/* Section Hero : bg-pink-30 */}
        <section className="bg-pink-30 py-16 px-6 text-center">
          <h1 className="text-4xl font-extrabold mb-4 text-slate-900">Espace Santé Connecté</h1>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">Retrouvez nos spécialistes et gérez vos rendez-vous en quelques clics.</p>
          <div className="flex justify-center gap-4">
            {/* BOUTON : bg-pink-500 */}
            <Link href="/auth/register" className="bg-pink-500 text-white px-8 py-3 rounded-lg font-bold hover:shadow-lg transition">
              Je suis un Patient
            </Link>
            <Link href="/auth/login" className="bg-white border border-slate-300 px-8 py-3 rounded-lg font-bold hover:bg-pink-30 hover:text-pink-500 transition text-slate-700">
              Accès Médecin
            </Link>
          </div>
        </section>

        {/* Section Services */}
        <section className="py-16 px-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="p-6 border rounded-2xl bg-white shadow-sm border-pink-200">
              {/* ICÔNE : text-pink-500 */}
              <div className="text-pink-500 text-2xl mb-4">👨‍⚕️</div>
              <h3 className="text-lg font-bold mb-4">Prochaines Disponibilités</h3>
              
              <div className="space-y-4">
                {availableSlots.length > 0 ? (
                  availableSlots.map((slot, i) => (
                    /* BORDURE ET FOND : border-pink-500 et bg-pink-30 */
                    <div key={i} className="border-l-4 border-pink-500 pl-4 py-1 bg-pink-30 rounded-r-lg">
                      <p className="text-sm font-bold text-slate-800">Dr. {slot.doctor_name}</p>
                      <p className="text-[11px] text-pink-500 font-semibold uppercase tracking-wider mt-1">
                        {new Intl.DateTimeFormat('fr-FR', { 
                          day: 'numeric', 
                          month: 'long',
                          hour: '2-digit',
                          minute: '2-digit'
                        }).format(new Date(slot.slot_datetime))}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400 italic">Aucun créneau libre cette semaine.</p>
                )}
              </div>
              
              {/* LIEN : text-pink-500 */}
              <Link href="/auth/register" className="block text-center mt-6 text-sm text-pink-500 font-bold hover:underline">
                Voir tous les médecins →
              </Link>
            </div>

            <div className="p-6 border rounded-2xl bg-white shadow-sm border-pink-200">
              <div className="text-green-600 text-2xl mb-4">🛡️</div>
              <h3 className="text-lg font-bold mb-4 text-slate-800">Votre Compte</h3>
              <Link href="/auth/login" className="text-sm text-slate-600 leading-relaxed hover:text-pink-500 transition">
                Connectez-vous pour payer vos consultations (requis 48h avant) et recevoir vos notifications.
              </Link>
            </div>

            <div className="p-6 border rounded-2xl bg-white shadow-sm border-pink-200 opacity-75">
              {/* ICÔNE : text-pink-500 */}
              <div className="text-pink-500 text-2xl mb-4">📱</div>
              <h3 className="text-lg font-bold mb-4 text-slate-900">Téléconsultation</h3>
              <p className="text-sm text-slate-600">
                Service en cours de déploiement pour la Clinique TALL.
              </p>
            </div>

          </div>
        </section>
      </main>

      <footer className="p-8 text-center text-pink-300 text-xs border-t bg-pink-30">
        © 2026 Clinique TALL - Système de Gestion Hospitalière
      </footer>
    </div>
  );
}