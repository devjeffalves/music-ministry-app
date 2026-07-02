// src/modals/ScheduleModal.tsx
import React, { useState } from "react";
import { Schedule } from "../types/schedule";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSave: (schedule: Schedule) => void;
}

const ScheduleModal: React.FC<Props> = ({ isOpen, onClose, onSave }) => {
    const [schedule, setSchedule] = useState<Schedule>({
        id: "",
        date: "",
        time: "",
        event: "",
        notes: "",
        musicians: [],
        repertoire: [],
    });

    if (!isOpen) return null;

    const handleSubmit = () => {
        if (!schedule.date || !schedule.time || !schedule.event) {
            alert("Fill all required fields.");
            return;
        }
        onSave(schedule);
        onClose();
        setSchedule({ id: "", date: "", time: "", event: "", notes: "", musicians: [], repertoire: [] });
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">
                <h2 className="text-xl font-semibold mb-4">Add Schedule</h2>
                <input
                    type="date"
                    placeholder="Date"
                    value={schedule.date}
                    onChange={(e) => setSchedule({ ...schedule, date: e.target.value })}
                    className="w-full border rounded p-2 mb-2"
                />
                <input
                    type="time"
                    placeholder="Time"
                    value={schedule.time}
                    onChange={(e) => setSchedule({ ...schedule, time: e.target.value })}
                    className="w-full border rounded p-2 mb-2"
                />
                <input
                    type="text"
                    placeholder="Event"
                    value={schedule.event}
                    onChange={(e) => setSchedule({ ...schedule, event: e.target.value })}
                    className="w-full border rounded p-2 mb-2"
                />
                <textarea
                    placeholder="Notes"
                    value={schedule.notes}
                    onChange={(e) => setSchedule({ ...schedule, notes: e.target.value })}
                    className="w-full border rounded p-2 mb-2"
                />

                <div className="flex justify-end gap-3 mt-4">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
                    <button onClick={handleSubmit} className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
                </div>
            </div>
        </div>
    );
};

export default ScheduleModal;
