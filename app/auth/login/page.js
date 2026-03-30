"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
// Importation de l'action pour corriger l'erreur de référence
import { loginUserAction } from '@/app/actions/auth'; 

export default function LoginPage() {
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    
    const message = searchParams.get('message');

    async function handleSubmit(formData) {
        setLoading(true);
        setError(null);
        
        try {
            // FIX : On définit "result" en appelant l'action serveur
            const result = await loginUserAction(formData);

            if (result?.error) {
                setError(result.error);
                setLoading(false);
            } else {
                // Redirection précise selon le rôle retourné par la BDD
                if (result.role === 'medecin') {
                    router.push('/dashboard/doctor/appointments');
                } else {
                    router.push('/dashboard/patient/book');
                }
            }
        } catch (err) {
            setError("Impossible de se connecter au serveur. Vérifiez MySQL.");
            setLoading(false);
        }
    }

    return (
        /* Fond de page : bg-pink-30 */
        <div className="min-h-screen bg-pink-30 flex items-center justify-center p-4">
            {/* Bordure de carte : border-pink-200 */}
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-pink-200">
                <div className="text-center mb-8">
                    {/* Logo et Titre : bg-pink-500 */}
                    <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">T</div>
                    <h1 className="text-2xl font-bold text-slate-800">Connexion</h1>
                    <p className="text-slate-500 mt-2">Accédez à votre espace Clinique TALL</p>
                </div>

                {message === 'success' && (
                    <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 text-green-700 text-sm">
                        Votre compte a été créé ! Vous pouvez vous connecter.
                    </div>
                )}

                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 text-red-700 text-sm">
                        {error}
                    </div>
                )}

                <form action={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                        <input 
                            name="email" 
                            type="email" 
                            required 
                            placeholder="votre@email.com"
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-pink-300 outline-none text-slate-900" 
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Mot de passe</label>
                        <input 
                            name="password" 
                            type="password" 
                            required 
                            placeholder="••••••••"
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-pink-300 outline-none text-slate-900" 
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-pink-500 text-white py-3 rounded-lg font-bold hover:bg-pink-600 transition disabled:bg-pink-400"
                    >
                        {loading ? "Connexion..." : "Se connecter"}
                    </button>
                </form>

                <p className="text-center mt-6 text-sm text-slate-400">
                    Pas encore de compte ?{" "}
                    <Link href="/auth/register" className="text-pink-500 font-bold hover:underline">
                        Créer un compte
                    </Link>
                </p>
            </div>
        </div>
    );
}