import { io } from 'socket.io-client';
export const promoterSocket = io('http://localhost:5000/promoter-requests');
