import React from 'react';
import { Thermometer, Layers, Droplet, AlertCircle, ShoppingBag } from 'lucide-react';

const RulesList: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="font-bold text-slate-800 text-lg mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-blue-500" />
          Sorting & Colors
        </h3>
        <ul className="space-y-3 text-slate-600 text-sm">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></span>
            <span><strong>Whites vs Non-Whites:</strong> Strict separation.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></span>
            <span><strong>Lights vs Darks:</strong> Wash blues separate from yellows.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></span>
            <span><strong>Materials:</strong> Cottons (t-shirts, towels) together. Jeans together. Sports separate.</span>
          </li>
        </ul>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="font-bold text-slate-800 text-lg mb-4 flex items-center gap-2">
          <Thermometer className="w-5 h-5 text-red-500" />
          Temperature Guide
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-3 bg-slate-50 rounded-lg">
            <span className="font-bold text-slate-900 block mb-1">60°C (Hot)</span>
            <p className="text-slate-600">Dish towels, bath towels, bed sheets.</p>
            <p className="text-slate-600 mt-1">White German-brand underwear.</p>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg">
             <span className="font-bold text-slate-900 block mb-1">40°C (Standard)</span>
             <p className="text-slate-600">Most daily loads. Colored towels, non-German underwear, old jeans.</p>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg">
             <span className="font-bold text-slate-900 block mb-1">30°C (Cool)</span>
             <p className="text-slate-600">New jeans (preserves color), delicate colored items.</p>
          </div>
          <div className="p-3 bg-red-50 border border-red-100 rounded-lg">
             <span className="font-bold text-red-700 block mb-1">20°C (Cold/Gentle)</span>
             <p className="text-red-900 font-semibold">WOOL ONLY.</p>
             <p className="text-red-800 text-xs">Anything hotter will shrink wool.</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="font-bold text-slate-800 text-lg mb-4 flex items-center gap-2">
          <Droplet className="w-5 h-5 text-purple-500" />
          Detergents
        </h3>
        <div className="space-y-4">
           <div className="flex items-center justify-between p-3 border-b border-slate-100">
              <div>
                <span className="font-bold text-purple-600 block">Coral</span>
                <span className="text-xs text-slate-500">For Colors</span>
              </div>
              <div className="text-right text-sm text-slate-700">Dark jeans, dark shirts, colored items.</div>
           </div>
           <div className="flex items-center justify-between p-3">
              <div>
                <span className="font-bold text-green-600 block">Persil</span>
                <span className="text-xs text-slate-500">For Universal</span>
              </div>
              <div className="text-right text-sm text-slate-700">Whites, towels, linens, sport.</div>
           </div>
        </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-2xl shadow-sm border border-blue-100">
        <h3 className="font-bold text-blue-900 text-lg mb-4 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          Crucial Tips
        </h3>
        <ul className="space-y-3 text-blue-800 text-sm">
          <li className="flex items-start gap-2">
            <ShoppingBag className="w-4 h-4 mt-0.5" />
            <span>Use a <strong>laundry bag</strong> for items with hooks (bras) to protect the machine drum.</span>
          </li>
          <li>• Don't leave wet laundry in machine (smell risk).</li>
          <li>• New jeans bleed color - wash carefully!</li>
          <li>• No softener on sports clothes (ruins wicking).</li>
        </ul>
      </div>
    </div>
  );
};

export default RulesList;