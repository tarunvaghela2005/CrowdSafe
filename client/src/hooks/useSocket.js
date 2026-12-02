import { useEffect } from "react";
import socket from "../socket/socket";


const useSocket = (userId) => {


    useEffect(() => {

        if (!userId) return;

        socket.emit("joinRoom", userId);

        console.log("Joined socket room:", userId);

        return () => {

            socket.off();

        };

    }, [userId]);

};


export default useSocket;