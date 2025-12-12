import React, { useState } from 'react';
import { Plus, Trash, Edit, Save, X, LogOut, Package, Upload, Check, Truck, Box } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product, OrderStatus } from '../types';

const AdminDashboard: React.FC = () => {
  const { isAdmin, loginAdmin, logoutAdmin, products, addProduct, deleteProduct, updateProduct, orders, updateOrderStatus } = useStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // Form State for Add/Edit
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginAdmin(username, password)) {
      setError('Invalid credentials. (Hint: admin / admin123)');
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    // Redirect to home if strictly following URL logic, but for now just update state
    window.history.pushState({}, '', '/');
    window.location.reload(); 
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const productToSave = {
      ...editingProduct,
      price: Number(editingProduct.price),
    } as Product;

    if (productToSave.id) {
      updateProduct(productToSave);
    } else {
      addProduct({
        ...productToSave,
        id: Date.now().toString(),
        isNew: true
      });
    }
    setEditingProduct(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingProduct(prev => prev ? ({ ...prev, image: reader.result as string }) : null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startEdit = (product: Product) => {
    setEditingProduct({ ...product });
  };

  const startNew = () => {
    setEditingProduct({
      name: '',
      category: '',
      price: 0,
      description: '',
      image: '',
      options: []
    });
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg border border-gray-200">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900">Admin Portal</h2>
            <p className="mt-2 text-sm text-gray-600">Access Restricted</p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-1">Username</label>
                <input
                  type="text"
                  required
                  className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-base font-medium"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-1">Password</label>
                <input
                  type="password"
                  required
                  className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-base font-medium"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            {error && <p className="text-red-500 text-sm bg-red-50 p-2 rounded text-center font-medium">{error}</p>}
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-md transition"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Store Management</h1>
        <button onClick={handleLogout} className="flex items-center text-red-600 hover:text-red-800 font-medium px-4 py-2 border border-red-200 rounded-lg hover:bg-red-50">
          <LogOut className="h-5 w-5 mr-2" /> Logout
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Order Management - Acting as Database Monitor */}
          <section>
             <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
               <Package className="mr-2 h-5 w-5 text-indigo-600" /> Live Orders Monitor
             </h2>
             <div className="bg-white shadow-sm overflow-hidden rounded-lg border border-gray-200 p-6">
                {orders.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center">No active orders in database.</p>
                ) : (
                  <ul className="space-y-6">
                    {orders.map(order => (
                      <li key={order.id} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3">
                           <div>
                             <div className="flex items-center gap-2">
                               <p className="font-bold text-indigo-700">{order.id}</p>
                               <span className={`text-xs px-2 py-0.5 rounded-full font-semibold border ${
                                 order.status === 'completed' ? 'bg-green-100 text-green-700 border-green-200' :
                                 order.status === 'cancelled' ? 'bg-red-100 text-red-700 border-red-200' :
                                 'bg-yellow-50 text-yellow-700 border-yellow-200'
                               }`}>
                                 {order.status.toUpperCase()}
                               </span>
                             </div>
                             <p className="text-sm text-gray-900 font-bold mt-1">{order.customerName}</p>
                             <p className="text-xs text-gray-500">{new Date(order.date).toLocaleString()}</p>
                           </div>
                           <span className="font-bold text-lg mt-2 sm:mt-0">Rp {order.total.toLocaleString('id-ID')}</span>
                        </div>
                        
                        {/* Status Controls */}
                        <div className="flex flex-wrap gap-2 mt-2">
                           <button onClick={() => updateOrderStatus(order.id, 'packed')} className={`px-3 py-1 text-xs rounded border flex items-center ${order.status === 'packed' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-800 font-medium hover:bg-gray-100'}`}>
                              <Box className="h-3 w-3 mr-1" /> Packed
                           </button>
                           <button onClick={() => updateOrderStatus(order.id, 'shipped')} className={`px-3 py-1 text-xs rounded border flex items-center ${order.status === 'shipped' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-800 font-medium hover:bg-gray-100'}`}>
                              <Truck className="h-3 w-3 mr-1" /> Shipped
                           </button>
                           <button onClick={() => updateOrderStatus(order.id, 'completed')} className={`px-3 py-1 text-xs rounded border flex items-center ${order.status === 'completed' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-800 font-medium hover:bg-gray-100'}`}>
                              <Check className="h-3 w-3 mr-1" /> Completed
                           </button>
                           <button onClick={() => updateOrderStatus(order.id, 'cancelled')} className={`px-3 py-1 text-xs rounded border flex items-center ${order.status === 'cancelled' ? 'bg-red-600 text-white border-red-600' : 'bg-white text-gray-800 font-medium hover:bg-gray-100'}`}>
                              <X className="h-3 w-3 mr-1" /> Cancel
                           </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
             </div>
          </section>

          {/* Product Management */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">Products</h2>
              <button 
                onClick={startNew}
                className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center text-sm font-medium hover:bg-green-700 transition shadow-sm"
              >
                <Plus className="h-4 w-4 mr-2" /> Add New
              </button>
            </div>

            <div className="bg-white shadow-sm overflow-hidden rounded-lg border border-gray-200">
              <ul className="divide-y divide-gray-200">
                {products.map(product => (
                  <li key={product.id} className="p-4 hover:bg-gray-50 flex items-center justify-between transition-colors">
                    <div className="flex items-center space-x-4">
                      <img src={product.image} alt="" className="h-12 w-12 rounded-lg object-cover bg-gray-100 border border-gray-200" />
                      <div>
                        <p className="text-sm font-bold text-gray-900">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.category} • Rp {product.price.toLocaleString('id-ID')}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button onClick={() => startEdit(product)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button onClick={() => deleteProduct(product.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition">
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Editor Form */}
        <div className="lg:col-span-1">
          {editingProduct ? (
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 sticky top-24">
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-100">
                <h3 className="font-bold text-lg text-gray-900">{editingProduct.id ? 'Edit Product' : 'New Product'}</h3>
                <button onClick={() => setEditingProduct(null)} className="hover:bg-gray-100 p-1 rounded"><X className="h-5 w-5 text-gray-500" /></button>
              </div>
              
              <form onSubmit={handleSaveProduct} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Name</label>
                  <input required className="w-full rounded-md border-gray-300 shadow-sm border p-3 text-sm text-gray-900 font-medium focus:ring-indigo-500 focus:border-indigo-500" 
                    value={editingProduct.name || ''} 
                    onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Price</label>
                  <input required type="number" className="w-full rounded-md border-gray-300 shadow-sm border p-3 text-sm text-gray-900 font-medium focus:ring-indigo-500 focus:border-indigo-500" 
                    value={editingProduct.price || 0} 
                    onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})} 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Category</label>
                  <input required className="w-full rounded-md border-gray-300 shadow-sm border p-3 text-sm text-gray-900 font-medium focus:ring-indigo-500 focus:border-indigo-500" 
                    value={editingProduct.category || ''} 
                    onChange={e => setEditingProduct({...editingProduct, category: e.target.value})} 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Description</label>
                  <textarea required rows={3} className="w-full rounded-md border-gray-300 shadow-sm border p-3 text-sm text-gray-900 font-medium focus:ring-indigo-500 focus:border-indigo-500" 
                    value={editingProduct.description || ''} 
                    onChange={e => setEditingProduct({...editingProduct, description: e.target.value})} 
                  />
                </div>
                
                {/* Image Upload */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Product Image</label>
                  
                  {/* URL Input fallback */}
                  <input 
                    placeholder="Enter Image URL"
                    className="w-full rounded-md border-gray-300 shadow-sm border p-3 text-sm text-gray-900 font-medium focus:ring-indigo-500 focus:border-indigo-500 mb-2" 
                    value={editingProduct.image || ''} 
                    onChange={e => setEditingProduct({...editingProduct, image: e.target.value})} 
                  />

                  {/* Local File Input */}
                  <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 mb-2 text-gray-500" />
                            <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span> local image</p>
                        </div>
                        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                    </label>
                  </div>
                  
                  {editingProduct.image && (
                    <div className="mt-2 relative h-32 w-full rounded-lg overflow-hidden border border-gray-200">
                      <img src={editingProduct.image} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <button type="submit" className="w-full flex items-center justify-center bg-indigo-600 text-white py-3 rounded-lg text-sm font-bold hover:bg-indigo-700 shadow-md transition transform active:scale-95">
                  <Save className="h-4 w-4 mr-2" /> Save Product
                </button>
              </form>
            </div>
          ) : (
             <div className="bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 p-12 text-center h-64 flex flex-col items-center justify-center text-gray-400">
               <Package className="h-10 w-10 mb-2" />
               <p>Select a product to edit or create new</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;