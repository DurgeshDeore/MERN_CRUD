// client/src/NotificationContext.jsx
import { createContext, useState, useContext } from 'react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
    const [msg, setMsg] = useState(null);
    const [type, setType] = useState('success');

    const flash = (message, status = 'success') => {
        setMsg(message);
        setType(status);
        setTimeout(() => setMsg(null), 3500); 
    };
    return (
        <NotificationContext.Provider value={{ flash }}>
            {children}
            {msg && (
                <div className={`alert alert-${type} position-fixed top-0 start-50 translate-middle-x mt-3 shadow`} 
                     style={{ zIndex: 10000 }}>
                    {msg}
                </div>
            )}
        </NotificationContext.Provider>
    );
};

export const useFlash = () => useContext(NotificationContext);