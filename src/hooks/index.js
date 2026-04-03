import  { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const EVENT = 'mousedown';

export const useClickAway = (ref, callback) => {

    useEffect(() => {
        const listener = (event) => {

            const target = event.target;

            if (!ref || !ref.current || ref.current.contains(target)) {
                return;
            }
            callback(event);
        };
        document.addEventListener(EVENT, listener);
        return () => {
            document.removeEventListener(EVENT, listener);
        };
    }, [ref, callback]);
}


export function useActiveMenu() {

    const [active, setActive] = useState('/');
    const location = useLocation();

    useEffect(() => {
        setActive(location.pathname);
    }, [location]);

    return active;
}