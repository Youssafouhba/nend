'use client';

import React, { useEffect } from 'react';

// Ce composant n'affichera rien. Son seul rôle est d'exécuter
// un useEffect pour définir le thème au chargement initial.
export function ThemeProvider({ children }: { children: React.ReactNode }) {

    useEffect(() => {
        // Ce code ne s'exécute qu'une seule fois, côté client.
        const savedTheme = localStorage.getItem('theme') || 'dark'; // On garde 'dark' par défaut

        if (savedTheme === 'light') {
            document.documentElement.classList.remove('dark');
        } else {
            document.documentElement.classList.add('dark');
        }
    }, []); // Le tableau vide [] garantit que cela ne s'exécute qu'au montage.

    return <>{children}</>;
}