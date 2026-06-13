import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2, X, Upload, ArrowLeft, ClipboardList, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  // Modal / Form state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editProductId, setEditProductId] = useState(null); // If set, we are editing
  
  // Input fields state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('');
  const [selectedFiles, setSelectedFiles] = useState([]); // Array of File objects
  const [existingImages, setExistingImages] = useState([]); // List of image strings when editing

  // Fetch all products
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch without paginated limit to let admin see entire inventory list
      const { data } = await axios.get('/api/products?limit=100');
      setProducts(data.products);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to retrieve products inventory list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openCreateModal = () => {
    setEditProductId(null);
    setName('');
    setDescription('');
    setPrice('');
    setStock('');
    setCategory('');
    setSelectedFiles([]);
    setExistingImages([]);
    setError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditProductId(product._id);
    setName(product.name);
    setDescription(product.description);
    setPrice(product.price);
    setStock(product.stock);
    setCategory(product.category);
    setSelectedFiles([]);
    setExistingImages(product.images || []);
    setError(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditProductId(null);
  };

  const handleFileChange = (e) => {
    setSelectedFiles(Array.from(e.target.files));
  };

  // Submit Handler (Multipart Form!)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg('');

    if (!name || !description || price === '' || stock === '' || !category) {
      setError('Please fill in all product fields');
      return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('stock', stock);
    formData.append('category', category);

    // Append new uploaded image files
    selectedFiles.forEach((file) => {
      formData.append('images', file);
    });

    // If editing, append remaining images
    if (editProductId) {
      existingImages.forEach((img) => {
        formData.append('existingImages', img);
      });
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      if (editProductId) {
        // Edit product
        await axios.put(`/api/products/${editProductId}`, formData, config);
        setSuccessMsg('Product updated successfully!');
      } else {
        // Create product
        await axios.post('/api/products', formData, config);
        setSuccessMsg('Product created successfully!');
      }

      closeModal();
      fetchProducts();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Error processing product submission');
    }
  };

  // Delete product handler
  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to permanently delete this product?')) {
      try {
        await axios.delete(`/api/products/${id}`);
        setSuccessMsg('Product deleted successfully!');
        fetchProducts();
        setTimeout(() => setSuccessMsg(''), 4000);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Failed to delete product');
      }
    }
  };

  // Remove existing image during edit modal
  const handleRemoveExistingImage = (imgSrc) => {
    setExistingImages((prev) => prev.filter((img) => img !== imgSrc));
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 80px' }}>
      
      {/* Back button */}
      <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '30px', fontSize: '0.9rem' }} className="back-btn">
        <ArrowLeft size={16} />
        <span>Return to Dashboard</span>
      </Link>

      {/* Header Banner */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>Manage Product Inventory</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '5px' }}>
            Add, update, or remove items from the Nexus Catalog.
          </p>
        </div>
        
        <button onClick={openCreateModal} className="btn btn-primary" style={{ display: 'flex', gap: '8px', height: '44px' }}>
          <Plus size={18} />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Success banner */}
      {successMsg && (
        <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: '10px', padding: '12px 16px', color: 'var(--secondary)', fontSize: '0.9rem', marginBottom: '25px', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <CheckCircle size={18} />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Products table */}
      {loading ? (
        <div className="flex-center" style={{ minHeight: '40vh', flexDirection: 'column', gap: '15px' }}>
          <div className="spinner"></div>
          <p style={{ color: 'var(--text-muted)' }}>Retrieving store inventory...</p>
        </div>
      ) : error && !isModalOpen ? (
        <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '10px', padding: '16px', color: 'var(--danger)', fontSize: '0.9rem', marginBottom: '25px' }}>
          {error}
        </div>
      ) : products.length === 0 ? (
        <div className="glass-card flex-center" style={{ minHeight: '30vh', flexDirection: 'column', gap: '15px' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>No products found in database.</p>
          <button onClick={openCreateModal} className="btn btn-primary btn-sm">Add First Product</button>
        </div>
      ) : (
        <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Preview</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock Quantity</th>
                  <th style={{ textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod) => (
                  <tr key={prod._id}>
                    
                    {/* Thumbnail */}
                    <td>
                      <div style={{ width: '50px', height: '50px', borderRadius: '8px', background: '#111827', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                        <img
                          src={prod.images && prod.images.length > 0 ? `/${prod.images[0]}` : '/uploads/placeholder.png'}
                          alt={prod.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                    </td>

                    {/* Name */}
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{prod.name}</td>

                    {/* Category */}
                    <td><span className="badge badge-processing">{prod.category}</span></td>

                    {/* Price */}
                    <td style={{ fontWeight: 700, color: '#34d399' }}>${prod.price.toFixed(2)}</td>

                    {/* Stock */}
                    <td style={{ color: prod.stock === 0 ? 'var(--danger)' : 'var(--text-primary)', fontWeight: prod.stock === 0 ? 700 : 400 }}>
                      {prod.stock === 0 ? 'Out of Stock' : `${prod.stock} units`}
                    </td>

                    {/* Action buttons */}
                    <td>
                      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                        <button
                          onClick={() => openEditModal(prod)}
                          className="btn btn-secondary btn-icon"
                          style={{ width: '36px', height: '36px', color: 'var(--primary)', borderColor: 'var(--border-color)' }}
                        >
                          <Edit2 size={14} />
                        </button>
                        
                        <button
                          onClick={() => handleDeleteProduct(prod._id)}
                          className="btn btn-secondary btn-icon"
                          style={{ width: '36px', height: '36px', color: 'var(--danger)', background: 'rgba(239, 68, 68, 0.05)', border: 'none' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Floating CRUD Modal form */}
      {isModalOpen && (
        <div className="flex-center" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(5, 7, 12, 0.8)', zIndex: 1000, backdropFilter: 'blur(5px)' }}>
          <div className="glass-card animate-fade-in modal-content" style={{ width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', padding: '30px', position: 'relative', border: '1px solid var(--primary)' }}>
            
            <button onClick={closeModal} style={{ position: 'absolute', top: '20px', right: '20px', color: 'var(--text-secondary)', cursor: 'pointer' }}>
              <X size={22} />
            </button>

            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '25px' }}>
              {editProductId ? 'Edit Product details' : 'Create New Product'}
            </h2>

            {error && (
              <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '10px', padding: '12px 16px', color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '20px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              
              <div className="form-group">
                <label className="form-label">Product Title</label>
                <input
                  type="text"
                  placeholder="Premium Leather Jacket"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description Details</label>
                <textarea
                  placeholder="Detailed breakdown of dimensions, fabrics, warranty..."
                  className="form-control"
                  rows="4"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  style={{ resize: 'vertical' }}
                ></textarea>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="form-row-mobile">
                <div className="form-group">
                  <label className="form-label">Price ($ USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="99.99"
                    className="form-control"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Inventory Quantity</label>
                  <input
                    type="number"
                    placeholder="25"
                    className="form-control"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <input
                  type="text"
                  placeholder="Apparel, Electronics, Home Decor"
                  className="form-control"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                />
              </div>

              {/* Editing: Show list of existing images with quick unlink buttons */}
              {editProductId && existingImages.length > 0 && (
                <div>
                  <label className="form-label" style={{ display: 'block', marginBottom: '10px' }}>Current Images (Click to delete)</label>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {existingImages.map((img, idx) => (
                      <div key={idx} style={{ position: 'relative', width: '60px', height: '60px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                        <img src={`/${img}`} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <button
                          type="button"
                          onClick={() => handleRemoveExistingImage(img)}
                          style={{ position: 'absolute', top: '2px', right: '2px', background: 'rgba(239, 68, 68, 0.8)', border: 'none', color: 'white', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Upload image files selector input */}
              <div className="form-group">
                <label className="form-label">Upload Product Images (Max 5 files)</label>
                <div style={{ position: 'relative', background: 'rgba(255, 255, 255, 0.02)', border: '1.5px dashed var(--border-color)', padding: '20px', borderRadius: '12px', textAlign: 'center', cursor: 'pointer' }}>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                  />
                  <Upload size={32} style={{ color: 'var(--text-muted)', marginBottom: '10px' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block' }}>
                    {selectedFiles.length > 0 
                      ? `Selected ${selectedFiles.length} file(s)` 
                      : 'Drag & Drop or Click to browse photos'}
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
                    PNG, JPEG, JPG, WEBP formats only
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
                <button type="button" onClick={closeModal} className="btn btn-secondary" style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  {editProductId ? 'Save Changes' : 'Publish Product'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 576px) {
          .form-row-mobile {
            grid-template-columns: 1fr !important;
            gap: 0px !important;
          }
        }
        .back-btn:hover {
          color: var(--primary) !important;
          transform: translateX(-4px);
        }
      `}</style>
    </div>
  );
};

export default AdminProducts;
