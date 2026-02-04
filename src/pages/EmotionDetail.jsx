import { ChevronLeft, Save, Calendar, Clock } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export const EmotionDetail = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [note, setNote] = useState('');
  const [selectedNuance, setSelectedNuance] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  if (!state?.emotion) return null;

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Simulate saving to Firestore
      // In a real app with proper config, this would work:
      // await addDoc(collection(db, 'logs'), {
      //   emotion: state.emotion.name,
      //   nuance: selectedNuance,
      //   note,
      //   timestamp: serverTimestamp()
      // });
      console.log('Saved to Firebase:', { emotion: state.emotion.name, nuance: selectedNuance, note });
      setTimeout(() => navigate('/'), 500);
    } catch (e) {
      console.error(e);
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500 pb-12">
      <div className="flex justify-between items-center"><button onClick={() => navigate(-1)}><ChevronLeft size={24} /></button><h1 className="text-lg font-bold">Dettagli</h1><button onClick={() => navigate('/')}>Annulla</button></div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4"><p className="text-[10px] text-gray-500 font-bold">DATA</p><p className="text-sm font-bold flex items-center gap-2">Oggi <Calendar size={14}/></p></Card>
        <Card className="p-4"><p className="text-[10px] text-gray-500 font-bold">ORA</p><p className="text-sm font-bold flex items-center gap-2">14:30 <Clock size={14}/></p></Card>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-xl">Come ti senti esattamente?</h3>
        <p className="text-sm text-gray-400">Hai selezionato <span className="text-primary font-bold">{state.emotion.name}</span></p>
        <div className="flex flex-wrap gap-2">
          {state.emotion.nuances.map(n => (
            <button
              key={n}
              onClick={() => setSelectedNuance(n)}
              className={`px-4 py-2 rounded-full border text-sm transition-all ${selectedNuance === n ? 'bg-primary text-black border-primary' : 'bg-surface text-white border-white/10'}`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="font-bold text-xl">Cosa sta succedendo?</h3>
        <textarea className="w-full h-40 bg-surface rounded-3xl p-6 border border-white/10" placeholder="Scrivi qui..." value={note} onChange={e => setNote(e.target.value)} />
      </div>

      <Button onClick={handleSave} disabled={isSaving || !selectedNuance} className="w-full flex items-center justify-center gap-2 py-5">
        {isSaving ? 'Salvataggio...' : <><Save size={20} /> Salva Registrazione</>}
      </Button>
    </div>
  );
};
