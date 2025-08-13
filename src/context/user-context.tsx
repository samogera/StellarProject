
'use client';

import React, { createContext, useState, useEffect, ReactNode } from 'react';

interface UserContextType {
    points: number;
    setPoints: React.Dispatch<React.SetStateAction<number>>;
}

const UserContext = createContext<UserContextType>({
    points: 0,
    setPoints: () => {},
});

const UserProvider = ({ children }: { children: ReactNode }) => {
    const [points, setPoints] = useState<number>(0);

    useEffect(() => {
        const savedPoints = localStorage.getItem('user-points');
        if (savedPoints) {
            setPoints(parseInt(savedPoints, 10));
        } else {
            // Set initial points if none are saved
            setPoints(85000);
        }
    }, []);

    useEffect(() => {
        // This effect runs when `points` changes, and saves it to localStorage.
        // We check if points is not the initial hydration value to avoid overwriting on load.
        // Using a threshold to avoid saving during initial hydration from 0
        if (points > 0) {
            localStorage.setItem('user-points', points.toString());
        }
    }, [points]);
    

    return (
        <UserContext.Provider value={{ points, setPoints }}>
            {children}
        </UserContext.Provider>
    );
};

export { UserContext, UserProvider };

    