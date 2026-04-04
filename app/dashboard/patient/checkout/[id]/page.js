import pool from '@/lib/db';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export default async function CheckoutPage({ params }) {
    // CORRECTION : Il faut await params pour accéder à id
    const resolvedParams = await params;
    const id = resolvedParams.id;

    if (!id) {
        return <div>Erreur : ID du rendez-vous manquant.</div>;
    }

    // Maintenant 'id' n'est plus undefined, la requête va fonctionner
    const [rows] = await pool.execute(
        "SELECT a.*, u.name as doctor_name FROM appointments a JOIN users u ON a.doctor_id = u.id WHERE a.id = ?",
        [id]
    );
    
    const apt = rows[0];

    // Si aucun rendez-vous n'est trouvé
    if (!apt) {
        return <div>Rendez-vous introuvable.</div>;
    }

    async function handlePaymentProcess() {
        "use server";
        await new Promise(r => setTimeout(r, 1500));

        await pool.execute("UPDATE appointments SET is_paid = 1 WHERE id = ?", [id]);
        
        await pool.execute(
            "INSERT INTO notifications (user_id, message) VALUES (?, ?)",
            [apt.patient_id, `💳 Paiement de 25€ validé pour votre RDV avec Dr. ${apt.doctor_name}.`]
        );

        revalidatePath('/dashboard/patient/my-appointments');
        redirect('/dashboard/patient/my-appointments');
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="max-w-md w-full bg-white rounded-[3rem] shadow-2xl p-10 border border-slate-100">
                <div className="text-center mb-10">
                    <div className="w-20 h-20 bg-pink-500 text-white rounded-3xl flex items-center justify-center mx-auto mb-6 text-3xl shadow-xl shadow-pink-200 rotate-3">
                        💳
                    </div>
                    <h1 className="text-3xl font-black text-slate-800">Paiement</h1>
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-2">Simulation</p>
                </div>

                <div className="bg-slate-50 rounded-[2rem] p-6 mb-8 border border-slate-100">
                    <div className="flex justify-between items-center mb-4 text-sm font-bold text-slate-600">
                        <span>Consultation Dr. {apt.doctor_name}</span>
                        <span>5000 FCFA</span>
                    </div>
                    <div className="h-px bg-slate-200 mb-4"></div>
                    <div className="flex justify-between items-center">
                        <span className="font-black text-slate-400 text-xs uppercase">Total</span>
                        <span className="font-black text-pink-500 text-2xl tracking-tighter">5000 FCFA</span>
                    </div>
                </div>

                <form action={handlePaymentProcess} className="space-y-4">
                    <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-pink-500 transition-all shadow-xl active:scale-95">
                        Confirmer & Payer
                    </button>
                    <p className="text-center text-[10px] text-slate-300 font-bold italic">🔒 Simulation de paiement sécurisé</p>
                </form>
            </div>
        </div>
    );
}