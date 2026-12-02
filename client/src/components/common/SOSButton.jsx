import { useState } from "react";
import SOSModal from "./SOSModal";

function SOSButton() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="fixed bottom-6 right-6 z-50 px-5 py-3 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white rounded-full font-black text-sm shadow-2xl shadow-red-500/50 flex items-center gap-2.5 animate-bounce hover:animate-none hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-white/20"
                title="Trigger Emergency SOS Alert"
                aria-label="Emergency SOS Panic Button"
            >
                <span className="text-lg">🚨</span>
                <span className="tracking-wider uppercase">SOS Panic</span>
            </button>

            <SOSModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}

export default SOSButton;
