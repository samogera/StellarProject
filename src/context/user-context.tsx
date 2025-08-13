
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
    const [points, setPoints] = useState<number>(50000);
    const [isInitialized, setIsInitialized] = useState(false);

    useEffect(() => {
        const savedPoints = localStorage.getItem('user-points');
        if (savedPoints) {
            setPoints(parseInt(savedPoints, 10));
        }
        setIsInitialized(true);
    }, []);

    useEffect(() => {
        // This effect runs when `points` changes, and saves it to localStorage.
        // We check if the component has been initialized to avoid overwriting on load.
        if (isInitialized) {
            localStorage.setItem('user-points', points.toString());
        }
    }, [points, isInitialized]);
    

    return (
        <UserContext.Provider value={{ points, setPoints }}>
            {children}
        </UserContext.Provider>
    );
};

export { UserContext, UserProvider };
