import React, { createContext, useContext, useMemo } from 'react';
import { apiClient } from '../lib/api-client';

const ApiContext = createContext();

export const useApi = () => useContext(ApiContext);

export const ApiProvider = ({ children }) => {
    // The API client is stateless and robust, so we don't need connection state management
    // like we did with MCP/SSE. We just provide the instance.

    const value = useMemo(() => ({
        client: apiClient,
        // We could add global error state or connection status here if we wanted to
        // implement offline detection listeners, but for now we keep it simple.
        isOnline: navigator.onLine
    }), []);

    return (
        <ApiContext.Provider value={value}>
            {children}
        </ApiContext.Provider>
    );
};
