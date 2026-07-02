import React from "react";
import ScheduleForm from "./ScheduleForm";
import MusicForm from "./MusicForm";
import MusicianForm from "./MusicianForm";

export default function Modals({
    showScheduleModal,
    setShowScheduleModal,
    showMusicModal,
    setShowMusicModal,
    showMusicianModal,
    setShowMusicianModal
}) {
    return (
        <>
            {showScheduleModal && (
                <div className="modal fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="glass-effect rounded-xl p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto border border-slate-600/50 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-white">Nova Escala</h3>
                            <button onClick={() => setShowScheduleModal(false)} className="text-slate-400 hover:text-white text-2xl transition-colors">&times;</button>
                        </div>
                        <ScheduleForm closeModal={() => setShowScheduleModal(false)} />
                    </div>
                </div>
            )}

            {showMusicModal && (
                <div className="modal fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="glass-effect rounded-xl p-6 w-full max-w-md mx-4 border border-slate-600/50 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-white">Nova Música</h3>
                            <button onClick={() => setShowMusicModal(false)} className="text-slate-400 hover:text-white text-2xl transition-colors">&times;</button>
                        </div>
                        <MusicForm closeModal={() => setShowMusicModal(false)} />
                    </div>
                </div>
            )}

            {showMusicianModal && (
                <div className="modal fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="glass-effect rounded-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto border border-slate-600/50 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-white">Novo músico</h3>
                            <button onClick={() => setShowMusicianModal(false)} className="text-slate-400 hover:text-white text-2xl transition-colors">&times;</button>
                        </div>
                        <MusicianForm closeModal={() => setShowMusicianModal(false)} />
                    </div>
                </div>
            )}
        </>
    );
}
