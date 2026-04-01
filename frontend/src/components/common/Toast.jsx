import { CheckCircle, XCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
  const isSuccess = type === 'success';

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
      <div className={`flex items-center gap-3 px-5 py-3.5 rounded-xl border shadow-2xl backdrop-blur-xl
        ${isSuccess
          ? 'bg-emerald-900/40 border-emerald-500/30 text-emerald-300'
          : 'bg-red-900/40 border-red-500/30 text-red-300'
        }`}>
        {isSuccess ? <CheckCircle size={20} /> : <XCircle size={20} />}
        <span className="text-sm font-medium">{message}</span>
        <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100 transition-opacity">
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default Toast;
