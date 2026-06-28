import { createSlice } from '@reduxjs/toolkit';
import { initialActivities } from '../../data/mockData';

const initialState = {
    logs: initialActivities || [],
};

const activityLogsSlice = createSlice({
    name: 'activityLogs',
    initialState,
    reducers: {
        addActivityLog: (state, action) => {
            const now = new Date();

            const timeStr = now.toLocaleTimeString('tr-TR', {
                hour: '2-digit',
                minute: '2-digit',
            });

            const newLog = {
                id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                userName: action.payload.userName || action.payload.user || 'Sistem',
                user: action.payload.userName || action.payload.user || 'Sistem',
                action: action.payload.action || '',
                targetName: action.payload.targetName || '',
                targetType: action.payload.targetType || '',
                roomName: action.payload.roomName || '',
                category: action.payload.category || 'Sistem',
                createdAt: action.payload.createdAt || timeStr,
                status: action.payload.status || 'success',
                details: action.payload.details || action.payload.action || '',
                importance: action.payload.importance || 'normal',
                date: action.payload.date || 'Bugün',
                time: action.payload.time || timeStr,
            };

            state.logs.unshift(newLog);

            if (state.logs.length > 100) {
                state.logs.pop();
            }
        },

        clearActivityLogs: (state) => {
            state.logs = [];
        },
    },
});

export const { addActivityLog, clearActivityLogs } = activityLogsSlice.actions;
export default activityLogsSlice.reducer;