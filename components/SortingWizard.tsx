import React, { useState } from 'react';
import { Shirt, Scissors, Zap, AlertTriangle, CheckCircle } from 'lucide-react';
import { DetergentType, WashResult } from '../types';

const SortingWizard: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [material, setMaterial] = useState<string>('');
  const [colorType, setColorType] = useState<string>('');
  const [isNewJeans, setIsNewJeans] = useState<boolean>(false);

  const reset = () => {
    setStep(1);
    setMaterial('');
    setColorType('');
    setIsNewJeans(false);
  };

  const calculateSettings = (): WashResult => {
    let res: WashResult = {
      temp: '40°C',
      detergent: DetergentType.PERSIL,
      softener: true,
      notes: [],
      program: 'Cotton / Standard'
    };

    // Material Logic
    if (material === 'wool') {
      res.temp = '20°C / COLD';
      res.program = 'Woolens / Handwash';
      res.softener = false; // Generally no softener for wool unless specific wool conditioner
      res.notes.push('CRITICAL: Heat will shrink wool. Gentle cycle only.');
      res.notes.push('Wash darks with darks, lights with lights.');
    } else if (material === 'sport') {
      res.program = 'Sport';
      res.softener = false;
      res.notes.push('Do NOT use fabric softener on sports gear.');
    } else if (material === 'silk') {
      res.program = 'Delicates / Silk';
      res.temp = '30°C';
      res.notes.push('Use laundry bag if possible.');
    } else if (material === 'jeans') {
      res.program = 'Denim / Cotton';
      res.detergent = DetergentType.CORAL; // Jeans are colored
      if (isNewJeans) {
        res.temp = '30°C';
        res.notes.push('New jeans will bleed color. Wash separately or with like colors.');
      } else {
        res.temp = '40°C';
      }
      res.notes.push('Wash inside out to preserve finish.');
    } else if (material === 'sheets_towels') {
      res.temp = '60°C';
      res.program = 'Cotton';
      res.detergent = DetergentType.PERSIL;
    } else if (material === 'underwear') {
        if (colorType === 'white') {
            res.temp = '60°C';
            res.notes.push('German white underwear is usually 60°C.');
        } else {
            res.temp = '40°C';
        }
    }

    // Color Logic Overrides
    if (colorType === 'dark' || colorType === 'colored') {
      res.detergent = DetergentType.CORAL;
    }
    
    // Explicit exclusions
    if (material === 'sport') {
        res.detergent = DetergentType.PERSIL; // Usually sport needs strong enzyme or specific sport detergent, default to Persil over Coral if not specified, but user said Coral for "Dark Jeans/Shirts". Prompt implies Coral is for "Colored Clothes". 
        // Refinement: If sport is colored, use Coral? Prompt says: "Colored clothes like dark jeans and dark shirts can be washed with the Coral detergent, use the Persil for all others."
        // Let's stick to: If it's explicitly dark/colored, use Coral.
        if (colorType === 'dark' || colorType === 'colored') {
            res.detergent = DetergentType.CORAL;
        } else {
             res.detergent = DetergentType.PERSIL;
        }
    }

    return res;
  };

  const result = calculateSettings();

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800">Settings Calculator</h2>
        {step > 1 && (
          <button onClick={reset} className="text-sm text-blue-600 hover:underline">
            Start Over
          </button>
        )}
      </div>

      {step === 1 && (
        <div className="animate-fade-in">
          <p className="mb-4 text-slate-600">What is the main material?</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'cotton', label: 'T-Shirts / Standard Cotton', icon: <Shirt className="w-5 h-5"/> },
              { id: 'jeans', label: 'Jeans / Heavy', icon: <Scissors className="w-5 h-5"/> },
              { id: 'sheets_towels', label: 'Towels & Sheets', icon: <div className="w-5 h-5 bg-slate-200 rounded-sm"/> },
              { id: 'underwear', label: 'Underwear / Socks', icon: <div className="text-xs font-bold border rounded px-1">U</div> },
              { id: 'sport', label: 'Sports / Synthetic', icon: <Zap className="w-5 h-5"/> },
              { id: 'wool', label: 'Wool', icon: <div className="font-serif italic">W</div> },
              { id: 'silk', label: 'Silk / Delicate', icon: <div className="font-serif italic">S</div> },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setMaterial(item.id);
                  if (item.id === 'jeans') {
                    setStep(1.5); // Special substep for jeans
                  } else {
                    setStep(2);
                  }
                }}
                className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-colors text-left"
              >
                <div className="text-slate-500">{item.icon}</div>
                <span className="font-medium text-slate-700">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 1.5 && (
        <div className="animate-fade-in">
          <p className="mb-4 text-slate-600">Are these jeans new?</p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => { setIsNewJeans(true); setStep(2); }}
              className="p-4 border border-slate-200 rounded-xl hover:bg-blue-50 text-left font-medium"
            >
              Yes, Brand New (First few washes)
            </button>
            <button
              onClick={() => { setIsNewJeans(false); setStep(2); }}
              className="p-4 border border-slate-200 rounded-xl hover:bg-blue-50 text-left font-medium"
            >
              No, they are old favorites
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fade-in">
          <p className="mb-4 text-slate-600">What color group?</p>
          <div className="grid grid-cols-1 gap-3">
            <button
              onClick={() => { setColorType('white'); setStep(3); }}
              className="p-4 border border-slate-200 rounded-xl hover:bg-blue-50 flex items-center gap-3"
            >
              <div className="w-6 h-6 rounded-full bg-white border border-slate-300"></div>
              <span className="font-medium">Whites</span>
            </button>
            <button
              onClick={() => { setColorType('colored'); setStep(3); }}
              className="p-4 border border-slate-200 rounded-xl hover:bg-blue-50 flex items-center gap-3"
            >
              <div className="w-6 h-6 rounded-full bg-blue-500 border border-blue-600"></div>
              <span className="font-medium">Colors / Lights (Yellows, Blues)</span>
            </button>
            <button
              onClick={() => { setColorType('dark'); setStep(3); }}
              className="p-4 border border-slate-200 rounded-xl hover:bg-blue-50 flex items-center gap-3"
            >
              <div className="w-6 h-6 rounded-full bg-slate-900 border border-black"></div>
              <span className="font-medium">Darks (Black, Navy, Dark Jeans)</span>
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="animate-fade-in space-y-6">
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
            <h3 className="text-blue-900 font-bold text-lg mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5"/> Recommended Settings
            </h3>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <span className="text-xs text-blue-600 uppercase font-bold tracking-wider">Temperature</span>
                <p className="text-3xl font-bold text-slate-800">{result.temp}</p>
              </div>
              <div>
                <span className="text-xs text-blue-600 uppercase font-bold tracking-wider">Detergent</span>
                <p className={`text-3xl font-bold ${result.detergent === DetergentType.CORAL ? 'text-purple-600' : 'text-green-600'}`}>
                  {result.detergent}
                </p>
              </div>
              <div>
                 <span className="text-xs text-blue-600 uppercase font-bold tracking-wider">Program</span>
                 <p className="text-lg font-semibold text-slate-700">{result.program}</p>
              </div>
              <div>
                 <span className="text-xs text-blue-600 uppercase font-bold tracking-wider">Softener?</span>
                 <p className={`text-lg font-semibold ${result.softener ? 'text-green-600' : 'text-red-500'}`}>
                    {result.softener ? 'YES' : 'NO'}
                 </p>
              </div>
            </div>
          </div>

          {result.notes.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-4">
              <h4 className="flex items-center gap-2 text-yellow-800 font-bold mb-2">
                <AlertTriangle className="w-4 h-4"/> Important Tips
              </h4>
              <ul className="list-disc list-inside space-y-1">
                {result.notes.map((note, idx) => (
                  <li key={idx} className="text-sm text-yellow-900">{note}</li>
                ))}
              </ul>
            </div>
          )}
          
          <button 
            onClick={reset}
            className="w-full py-3 bg-slate-800 text-white rounded-xl font-semibold hover:bg-slate-700 transition-colors"
          >
            Start New Load
          </button>
        </div>
      )}
    </div>
  );
};

export default SortingWizard;