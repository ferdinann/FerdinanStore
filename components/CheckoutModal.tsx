import React, { useState } from 'react';
import { X, Send, CreditCard, MapPin, Phone, User, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PAYMENT_METHODS } from '../services/mockData';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { cart, placeOrder } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: ''
  });

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    const orderId = `ORD-${Date.now()}`;
    const selectedPayment = PAYMENT_METHODS.find(p => p.id === formData.paymentMethod)?.name || formData.paymentMethod;

    const newOrder = {
      id: orderId,
      items: cart,
      total: total,
      customerName: formData.name,
      customerPhone: formData.phone,
      shippingAddress: formData.address,
      paymentMethod: selectedPayment,
      date: new Date().toISOString(),
      status: 'pending' as const
    };

    placeOrder(newOrder);

    const productsList = cart.map(item => {
      const variants = Object.entries(item.selectedOptions).map(([k, v]) => `${v}`).join(', ');
      return `- ${item.name} (${variants}) x${item.quantity} = Rp ${(item.price * item.quantity).toLocaleString('id-ID')}`;
    }).join('\n');

    const message = 
`*Halo FerdinanStore, saya ingin order!*

*Detail Pesanan:*
${productsList}

*Total: Rp ${total.toLocaleString('id-ID')}*

*Data Pengiriman:*
Nama: ${formData.name}
No HP: ${formData.phone}
Alamat: ${formData.address}
Pembayaran: ${selectedPayment}

Mohon diproses, Terima Kasih!`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/6283166896713?text=${encodedMessage}`;

    window.open(waUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-slate-900/60 bg-opacity-75 transition-opacity backdrop-blur-sm" onClick={onClose}></div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl w-full">
          <div className="flex flex-col md:flex-row h-full">
            
            {/* Left: Order Summary */}
            <div className="md:w-5/12 bg-gray-50 p-8 border-r border-gray-100">
               <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                 <ShoppingBag className="h-5 w-5 text-indigo-600" /> Order Summary
               </h3>
               <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 no-scrollbar mb-6">
                  {cart.map((item) => (
                    <div key={item.cartId} className="flex gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                      <img src={item.image} className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                      <div className="flex-1">
                        <span className="font-bold text-slate-900 text-sm block line-clamp-1">{item.name}</span>
                        <p className="text-xs text-slate-500 mt-1 mb-1">
                          {Object.values(item.selectedOptions).join(', ')}
                        </p>
                        <div className="flex justify-between items-end">
                           <span className="text-xs font-semibold bg-gray-100 px-2 py-0.5 rounded text-slate-600">x{item.quantity}</span>
                           <span className="text-sm font-bold text-indigo-600">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="pt-6 border-t border-gray-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-500">Subtotal</span>
                    <span className="font-bold text-slate-900">Rp {total.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg mt-4 pt-4 border-t border-gray-200 border-dashed">
                    <span className="font-extrabold text-slate-900">Total</span>
                    <span className="font-extrabold text-indigo-600 text-xl">Rp {total.toLocaleString('id-ID')}</span>
                  </div>
                </div>
            </div>

            {/* Right: Form */}
            <div className="md:w-7/12 p-8 bg-white relative">
              <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600">
                <X className="h-5 w-5" />
              </button>

              <h3 className="text-2xl font-bold text-slate-900 mb-1">Shipping Details</h3>
              <p className="text-slate-500 text-sm mb-8">Please fill in your delivery information.</p>

              <form id="checkout-form" onSubmit={handleSubmit} className="space-y-5">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    required
                    type="text"
                    placeholder="Full Name"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 text-slate-900 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all font-medium placeholder-gray-400"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    required
                    type="tel"
                    placeholder="WhatsApp Number (e.g. 0812...)"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 text-slate-900 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all font-medium placeholder-gray-400"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <div className="relative">
                  <div className="absolute top-3 left-3 pointer-events-none">
                    <MapPin className="h-5 w-5 text-gray-400" />
                  </div>
                  <textarea
                    required
                    rows={3}
                    placeholder="Shipping Address"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 text-slate-900 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all font-medium placeholder-gray-400"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                </div>

                <div className="pt-2">
                  <label className="block text-sm font-bold text-slate-700 mb-3 ml-1">Payment Method</label>
                  <div className="grid grid-cols-2 gap-3">
                    {PAYMENT_METHODS.map(method => (
                      <div 
                        key={method.id}
                        onClick={() => setFormData({...formData, paymentMethod: method.id})}
                        className={`cursor-pointer border-2 rounded-xl p-3 flex items-center justify-center text-sm font-bold transition-all ${
                          formData.paymentMethod === method.id 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                          : 'border-gray-100 bg-white text-slate-500 hover:border-gray-300'
                        }`}
                      >
                         {method.name}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    type="submit"
                    className="w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-xl shadow-lg shadow-green-200 text-base font-bold text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all transform active:scale-95"
                  >
                    <Send className="h-5 w-5 mr-2" />
                    Complete Order via WhatsApp
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;