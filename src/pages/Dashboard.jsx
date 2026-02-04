import { Plus, Bell, Wind, Heart } from 'lucide-react';
import { Card } from '../components/Card';
import { Link } from 'react-router-dom';
import { BarChart, Bar, ResponsiveContainer, XAxis } from 'recharts';
const data = [ { name: 'LUN', value: 40 }, { name: 'MAR', value: 60 }, { name: 'MER', value: 30 }, { name: 'GIO', value: 80 }, { name: 'VEN', value: 50 }, { name: 'SAB', value: 90 }, { name: 'DOM', value: 70 } ];
export const Dashboard = () => (
  <div className="space-y-8">
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-surface overflow-hidden"><img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marco" /></div>
        <div><p className="text-xs text-gray-400">BENVENUTO</p><h1 className="text-xl font-bold">Ciao, Marco</h1></div>
      </div>
      <button className="w-12 h-12 rounded-full bg-surface flex items-center justify-center"><Bell size={20} /></button>
    </div>
    <div className="grid grid-cols-2 gap-4">
      <Card><p className="text-xs text-gray-400 font-bold uppercase">Stato Odierno</p><p className="text-xl font-bold">Sereno</p></Card>
      <Card><p className="text-xs text-gray-400 font-bold uppercase">Streak</p><p className="text-xl font-bold">5 Giorni</p></Card>
    </div>
    <div className="flex flex-col items-center gap-4 py-8">
      <h2 className="text-2xl font-bold text-center">Come ti senti in<br />questo momento?</h2>
      <Link to="/track"><div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center"><Plus size={40} className="text-black" /></div></Link>
      <p className="font-bold text-gray-300">Registra Emozione</p>
    </div>
    <Card className="h-48 pt-8"><ResponsiveContainer><BarChart data={data}><Bar dataKey="value" fill="#19e66b" radius={[4, 4, 0, 0]} /><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 10}} /></BarChart></ResponsiveContainer></Card>
  </div>
);
