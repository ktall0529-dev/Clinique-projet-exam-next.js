"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { loginUserAction } from '@/app/actions/auth'; 

export default function LoginPage() {
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    
    const message = searchParams.get('message');
    const redirectTo = searchParams.get('redirect'); // Récupère l'URL de redirection

    async function handleSubmit(formData) {
        setLoading(true);
        setError(null);
        
        try {
            const result = await loginUserAction(formData);

            if (result.success) {
                if (result.role === 'doctor') {
                    router.push('/dashboard/doctor/appointments');
                } else {
                    // Redirige vers la page demandée OU vers la prise de RDV par défaut
                    const destination = redirectTo || '/dashboard/patient/book';
                    router.push(destination);
                }
            } else {
                setError(result.error || "Identifiants incorrects.");
                setLoading(false);
            }
        } catch (err) {
            setError("Erreur de connexion au serveur.");
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-pink-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-10 border border-pink-100">
                <div className="text-center mb-8">
                    <div className="w-14 h-14 bg-pink-500 rounded-2xl flex items-center justify-center text-white font-black text-2xl mx-auto mb-4 shadow-lg shadow-pink-200">T</div>
                    <h1 className="text-3xl font-black text-slate-800 tracking-tight">Connexion</h1>
                    <p className="text-slate-400 font-bold text-sm mt-2">Accédez à votre espace Clinique TALL</p>
                </div>

                {message === 'success' && (
                    <div className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl mb-6 text-xs font-black uppercase tracking-widest text-center border border-emerald-100">
                        Compte créé ! Connectez-vous.
                    </div>
                )}

                {error && (
                    <div className="bg-rose-50 text-rose-500 p-4 rounded-2xl mb-6 text-xs font-black text-center border border-rose-100">
                        {error}
                    </div>
                )}

                <form action={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-2">Email</label>
                        <input 
                            name="email" 
                            type="email" 
                            required 
                            placeholder="votre@email.com"
                            className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-pink-300 outline-none text-slate-900 font-bold placeholder:text-slate-300" 
                        />
                    </div>

                    <div>
                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-2">Mot de passe</label>
                        <input 
                            name="password" 
                            type="password" 
                            required 
                            placeholder="••••••••"
                            className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-pink-300 outline-none text-slate-900 font-bold placeholder:text-slate-300" 
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-pink-500 transition-all shadow-xl disabled:bg-slate-300 active:scale-95"
                    >
                        {loading ? "Chargement..." : "Se connecter"}
                    </button>
                </form>

                <p className="text-center mt-8 text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Nouveau ici ?{" "}
                    <Link href="/auth/register" className="text-pink-500 hover:underline ml-1">
                        Créer un compte
                    </Link>
                </p>
            </div>
        </div>
    );
}