// app/actions/auth.js
"use server";

import pool from '@/lib/db';
import { cookies } from 'next/headers';

/**
 * ACTION : CONNEXION
 */
export async function loginUserAction(formData) {
    const email = formData.get('email');
    const password = formData.get('password');

    try {
        // On récupère l'id, le nom et surtout le ROLE
        const [rows] = await pool.execute(
            'SELECT id, name, role FROM users WHERE email = ? AND password = ?',
            [email, password]
        );

        // Si aucun utilisateur n'est trouvé
        if (rows.length === 0) {
            return { error: "Email ou mot de passe incorrect." };
        }

        const user = rows[0];
        
        // LOG de contrôle : regarde ton terminal VS Code quand tu te connectes
        console.log("Connexion réussie ! Rôle détecté en BDD :", user.role);

        // On stocke le rôle dans un cookie (optionnel mais utile pour la sécurité)
        const cookieStore = await cookies();
        cookieStore.set('user_role', user.role, { 
            httpOnly: true,
            maxAge: 60 * 60 * 24 // 1 jour
        });

        // On renvoie SUCCESS et le ROLE au composant Client (login/page.js)
        return { 
            success: true, 
            role: user.role 
        };

    } catch (error) {
        console.error("Détail de l'erreur SQL (Login):", error.message);
        return { error: "Erreur de base de données. Vérifiez vos colonnes." };
    }
}

/**
 * ACTION : INSCRIPTION
 */
export async function registerUserAction(formData) {
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    const role = formData.get('role'); // Récupère 'patient' ou 'medecin' du select

    try {
        // Insertion dans la table users
        await pool.execute(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, password, role]
        );

        console.log(`Nouvel utilisateur inscrit : ${name} avec le rôle ${role}`);

        return { success: true };

    } catch (error) {
        console.error("Détail de l'erreur SQL (Register):", error.message);
        return { error: "L'inscription a échoué. L'email est peut-être déjà utilisé." };
    }
}