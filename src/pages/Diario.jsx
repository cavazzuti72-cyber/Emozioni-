import { ChevronLeft, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { mockLogs } from '../data/mockData';

export const Diario = () => {
  const navigate = useNavigate();
  const [logs, setLogs] = useState(mockLogs);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex justify-between items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2"><ChevronLeft size={24} /></button>
        <h1 className="text-lg font-bold">Diario Emotivo</h1>
        <div />
      </div>

      <div className="space-y-4">
        {logs.map((log) => (
          <Card key={log.id} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                <Calendar size={12} /> {log.date} • {log.time}
              </span>
              <span className="px-2 py-1 rounded-md bg-primary/10 text-primary text-[10px] font-black uppercase">
                {log.emotion}
              </span>
            </div>
            <p className="font-bold text-lg">{log.nuance}</p>
            {log.note && <p className="text-sm text-gray-400 italic">"{log.note}"</p>}
          </Card>
        ))}
      </div>
    </div>
  );
};
