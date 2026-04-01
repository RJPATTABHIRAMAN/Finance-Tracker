import { useEffect, useState } from 'react';
import { Wallet, TrendingUp, TrendingDown, IndianRupee } from 'lucide-react';

const SummaryCards = ({ summary }) => {
  const cards = [
    {
      label: 'Total Balance',
      value: summary?.totalBalance || 0,
      icon: Wallet,
      gradient: 'from-indigo-600 to-violet-600',
      shadow: 'shadow-indigo-500/20',
      textColor: 'text-indigo-400',
      bgGlow: 'bg-indigo-600/10',
    },
    {
      label: 'Monthly Income',
      value: summary?.monthlyIncome || 0,
      icon: TrendingUp,
      gradient: 'from-emerald-600 to-teal-600',
      shadow: 'shadow-emerald-500/20',
      textColor: 'text-emerald-400',
      bgGlow: 'bg-emerald-600/10',
    },
    {
      label: 'Monthly Expenses',
      value: summary?.monthlyExpense || 0,
      icon: TrendingDown,
      gradient: 'from-rose-600 to-pink-600',
      shadow: 'shadow-rose-500/20',
      textColor: 'text-rose-400',
      bgGlow: 'bg-rose-600/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`glass-card-hover p-6 animate-slide-up`}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-dark-400 text-sm font-medium">{card.label}</span>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-lg ${card.shadow}`}>
                <Icon size={18} className="text-white" />
              </div>
            </div>
            <div className="flex items-baseline gap-1">
              <IndianRupee size={22} className={card.textColor} />
              <AnimatedNumber value={Math.abs(card.value)} className={`text-3xl font-bold ${card.textColor}`} />
            </div>
            {card.label === 'Total Balance' && (
              <p className={`text-xs mt-2 ${card.value >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {card.value >= 0 ? '↑ Positive' : '↓ Negative'} balance
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

const AnimatedNumber = ({ value, className }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const duration = 800;
    const steps = 30;
    const increment = value / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(current + increment, value);
      setDisplay(current);
      if (step >= steps) {
        setDisplay(value);
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return <span className={className}>{Number(display).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>;
};

export default SummaryCards;
