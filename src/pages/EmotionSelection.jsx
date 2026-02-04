import { X, HelpCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { mockEmotions } from '../data/mockData';
import { Icon } from '../components/Icon';
export const EmotionSelection = () => {
  const navigate = useNavigate();
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center"><button onClick={() => navigate(-1)}><X size={24} /></button><h1 className="text-lg font-bold">Tracciamento</h1><HelpCircle size={24} /></div>
      <div className="grid grid-cols-2 gap-4">
        {mockEmotions.map(em => (
          <Card key={em.id} onClick={() => navigate('/track/detail', { state: { emotion: em } })} className="flex flex-col items-center gap-4 py-8">
            <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: `${em.color}20`, color: em.color }}><Icon name={em.icon} size={32} /></div>
            <span className="font-bold">{em.name}</span>
          </Card>
        ))}
      </div>
    </div>
  );
};
