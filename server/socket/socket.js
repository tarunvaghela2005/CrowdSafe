const { Server } = require("socket.io");

let io;

const initSocket = (server, frontendOrigins = ["http://localhost:5173"]) => {
    io = new Server(server, {
        cors: {
            origin: frontendOrigins,
            credentials: true
        }
    });

    io.on("connection", (socket) => {
        console.log("⚡ User connected to Socket.IO:", socket.id);

        // Join user room
        socket.on("joinRoom", (userId) => {
            socket.join(userId);
            console.log("User joined room:", userId);
        });

        // Realtime SOS Panic Alert Handler
        socket.on("sos_alert", (sosData) => {
            console.log("🚨 SOS PANIC SIGNAL RECEIVED ON SERVER:", sosData);
            io.emit("sos_alert", sosData);
        });

        // Cancel SOS Alert / False Alarm Handler
        socket.on("cancel_sos_alert", (sosData) => {
            console.log("🟢 SOS CANCELLED BY USER:", sosData);
            io.emit("cancel_sos_alert", sosData);
        });

        socket.on("disconnect", () => {
            console.log("User disconnected from Socket.IO:", socket.id);
        });
    });
};

const getIO = () => {
    if (!io) {
        throw new Error("Socket.io not initialized");
    }
    return io;
};

module.exports = {
    initSocket,
    getIO
};
