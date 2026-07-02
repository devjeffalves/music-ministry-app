import React, { useState } from 'react';
import dayjs from 'dayjs';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarSelectorProps {
    selectedDates: string[];
    onToggleDate: (date: string) => void;
}

const CalendarSelector: React.FC<CalendarSelectorProps> = ({ selectedDates, onToggleDate }) => {
    const [currentMonth, setCurrentMonth] = useState(dayjs());

    const startOfMonth = currentMonth.startOf('month');
    const endOfMonth = currentMonth.endOf('month');
    const startDate = startOfMonth.startOf('week');
    const endDate = endOfMonth.endOf('week');

    const calendar = [];
    let day = startDate;

    while (day.isBefore(endDate, 'day') || day.isSame(endDate, 'day')) {
        calendar.push(day);
        day = day.add(1, 'day');
    }

    const nextMonth = () => setCurrentMonth(currentMonth.add(1, 'month'));
    const prevMonth = () => setCurrentMonth(currentMonth.subtract(1, 'month'));

    const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

    return (
        <div className="bg-slate-800/50 border border-slate-600 rounded-lg p-4">
            <div className="flex justify-between items-center mb-4">
                <button type="button" onClick={prevMonth} className="p-1 hover:bg-slate-700 rounded transition-colors">
                    <ChevronLeft size={20} className="text-slate-300" />
                </button>
                <h4 className="font-semibold text-slate-200 capitalize">
                    {currentMonth.format('MMMM YYYY')}
                </h4>
                <button type="button" onClick={nextMonth} className="p-1 hover:bg-slate-700 rounded transition-colors">
                    <ChevronRight size={20} className="text-slate-300" />
                </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {weekDays.map((wd) => (
                    <div key={wd} className="text-xs font-semibold text-slate-400">
                        {wd}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
                {calendar.map((date, i) => {
                    const dateString = date.format('YYYY-MM-DD');
                    const isSelected = selectedDates.includes(dateString);
                    const isCurrentMonth = date.month() === currentMonth.month();
                    
                    return (
                        <button
                            key={i}
                            type="button"
                            onClick={() => onToggleDate(dateString)}
                            className={`p-2 text-sm rounded-lg transition-all ${
                                !isCurrentMonth ? 'text-slate-600 opacity-50' : 'text-slate-200'
                            } ${
                                isSelected 
                                ? 'bg-red-500/80 hover:bg-red-600 text-white shadow shadow-red-500/50' 
                                : 'hover:bg-slate-700 bg-slate-800/80'
                            }`}
                        >
                            {date.date()}
                        </button>
                    );
                })}
            </div>
            
            <div className="mt-4 flex flex-wrap gap-2">
                {selectedDates.sort().map(d => (
                    <span key={d} className="text-xs bg-red-900/40 text-red-300 border border-red-800/50 px-2 py-1 rounded-md flex items-center gap-1">
                        {dayjs(d).format('DD/MM/YYYY')}
                        <button type="button" onClick={() => onToggleDate(d)} className="hover:text-red-100 ml-1">×</button>
                    </span>
                ))}
                {selectedDates.length === 0 && (
                    <span className="text-xs text-slate-500 italic">Nenhuma data selecionada</span>
                )}
            </div>
        </div>
    );
};

export default CalendarSelector;
