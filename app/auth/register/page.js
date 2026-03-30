"use client"; // Obligatoire pour utiliser useState et useRouter

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
// Vérifie que ce chemin pointe bien vers ton action
import { registerUserAction } from '@/app/actions/auth';

export default function RegisterPage() {
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleSubmit(formData) {
        setLoading(true);
        setError(null);
        
        try {
            // Appel de l'action serveur (Server Action)
            const result = await registerUserAction(formData);
            
            if (result?.error) {
                setError(result.error);
                setLoading(false);
            } else {
                // Redirection vers login après succès
                router.push('/auth/login?message=success');
            }
        } catch (err) {
            setError("Impossible de contacter le serveur. Vérifiez MySQL.");
            setLoading(false);
        }
    }

    return (
        /* Fond de page : bg-pink-30 */
        <div className="min-h-screen bg-pink-30 flex items-center justify-center p-4">
            {/* Bordure de carte : border-pink-200 */}
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-pink-200">
                <div className="text-center mb-8">
                    {/* Logo : bg-pink-500 */}
                    <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">T</div>
                    <h1 className="text-2xl font-bold text-slate-800">Inscription</h1>
                    <p className="text-slate-500 mt-2">Créez votre compte utilisateur</p>
                </div>

                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 text-red-700 text-sm">
                        {error}
                    </div>
                )}

                {/* Formulaire */}
                <form action={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Nom Complet</label>
                        <input 
                            name="name" 
                            type="text" 
                            required 
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-pink-300 outline-none text-slate-900" 
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                        <input 
                            name="email" 
                            type="email" 
                            required 
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-pink-300 outline-none text-slate-900" 
                        />
                    </div>

                    {/* NOUVEAU : Sélection du rôle */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Vous êtes ?</label>
                        <select 
                            name="role" 
                            required 
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-pink-300 outline-none bg-white text-slate-700"
                        >
                            <option value="patient">Un Patient</option>
                            <option value="medecin">Un Médecin</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Mot de passe</label>
                        <input 
                            name="password" 
                            type="password" 
                            required 
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-pink-300 outline-none text-slate-900" 
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-pink-500 text-white py-3 rounded-lg font-bold hover:bg-pink-600 transition disabled:bg-pink-400"
                    >
                        {loading ? "Chargement..." : "Créer mon compte"}
                    </button>
                </form>

                <p className="text-center mt-6 text-sm text-slate-400">
                    Déjà inscrit ?{" "}
                    <Link href="/auth/login" className="text-pink-500 font-bold hover:underline">
                        Se connecter
                    </Link>
                </p>
            </div>
        </div>
    );
}