import React from 'react';
import { X, Package, Truck, CheckCircle, Clock, AlertCircle, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types';

interface OrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const getStatusStyles = (status: OrderStatus) => {
  switch (status) {
    case 'pending': return { bg: 'bg-yellow-50', text: 'text-yellow-700', icon: Clock };
    case 'packed': return { bg: 'bg-blue-50', text: 'text-blue-700', icon: Package };
    case 'shipped': return { bg: 'bg-indigo-50', text: 'text-indigo-700', icon: Truck };
    case 'completed': return { bg: 'bg-green-50', text: 'text-green-700', icon: CheckCircle };
    case 'cancelled': return { bg: 'bg-red-50', text: 'text-red-700', icon: AlertCircle };
    default: return { bg: 'bg-gray-50', text: 'text-gray-700', icon: Clock };
  }
};

const OrdersModal: React.FC<OrdersModalProps> = ({ isOpen, onClose }) => {
  const { orders } = useStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
        <div className="fixed inset-0 bg-slate-900/60 bg-opacity-75 transition-opacity backdrop-blur-sm" onClick={onClose}></div>
        
        <div className="inline-block bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:max-w-2xl w-full">
          <div className="px-6 py-6 border-b border-gray-100 flex justify-between items-center bg-white">
             <div className="flex items-center gap-3">
               <div className="p-2 bg-indigo-50 rounded-lg">
                 <ShoppingBag className="h-6 w-6 text-indigo-600" />
               </div>
               <div>
                 <h3 className="text-xl font-bold text-slate-900">My Orders</h3>
                 <p className="text-xs text-slate-500">Track your past purchases</p>
               </div>
             </div>
             <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 transition">
               <X className="h-6 w-6 text-slate-400" />
             </button>
          </div>

          <div className="p-6 bg-gray-50 min-h-[300px] max-h-[70vh] overflow-y-auto no-scrollbar">
            {orders.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                   <Package className="h-8 w-8 text-gray-300" />
                </div>
                <h4 className="text-slate-900 font-bold mb-1">No orders yet</h4>
                <p className="text-slate-500 text-sm">Start shopping to see your orders here.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => {
                  const style = getStatusStyles(order.status);
                  const StatusIcon = style.icon;
                  
                  return (
                    <div key={order.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                           <div className="flex items-center gap-2 mb-1">
                             <span className="font-mono text-xs text-slate-400">#{order.id}</span>
                             <span className="text-xs text-slate-400">•</span>
                             <span className="text-xs text-slate-500">{new Date(order.date).toLocaleDateString()}</span>
                           </div>
                           <h4 className="font-bold text-slate-900 text-sm">To: {order.customerName}</h4>
                        </div>
                        <div className={`px-3 py-1 rounded-full flex items-center gap-1.5 ${style.bg} ${style.text}`}>
                           <StatusIcon className="h-3.5 w-3.5" />
                           <span className="text-xs font-bold uppercase tracking-wide">{order.status}</span>
                        </div>
                      </div>

                      <div className="bg-gray-50 rounded-xl p-3 mb-4 space-y-2">
                         {order.items.map((item, idx) => (
                           <div key={idx} className="flex justify-between text-sm">
                              <span className="text-slate-700 font-medium">
                                <span className="text-slate-400 mr-2">{item.quantity}x</span> 
                                {item.name}
                              </span>
                              <span className="text-slate-900 font-bold">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</span>
                           </div>
                         ))}
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                        <span className="text-sm font-semibold text-slate-500">Total Amount</span>
                        <span className="text-lg font-extrabold text-indigo-600">Rp {order.total.toLocaleString('id-ID')}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrdersModal;