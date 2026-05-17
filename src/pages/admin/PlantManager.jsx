import React, { useState } from 'react';
import { usePlants } from '../../context/PlantContext';
import { Plus, Edit2, Trash2, Search, X, ImagePlus, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

// Canonical empty form — always has images as []
const EMPTY_FORM = {
  name: '',
  price: '',
  purpose: '',
  images: [],        // single source of truth — always an array
  badges: '',
  description: '',
  water: '',
  light: '',
  maintenance: '',
  vastu: '',
  placement: '',
  personality: '',
  perfectFor: '',
};

const PlantManager = () => {
  const { plants, addPlant, updatePlant, deletePlant } = usePlants();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);

  const set = (key, value) => setFormData(prev => ({ ...prev, [key]: value }));

  // ── Image upload ──────────────────────────────────────────────────────────
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        // prev.images is always [] here — guaranteed by EMPTY_FORM / openModal
        setFormData(prev => ({
          ...prev,
          images: [...(prev.images ?? []), event.target.result],
        }));
      };
      reader.readAsDataURL(file);
    });

    // Reset file input so the same file can be re-selected if removed
    e.target.value = '';
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  // ── Modal open/close ──────────────────────────────────────────────────────
  const openModal = (plant = null) => {
    if (plant) {
      setEditingId(plant.id);
      setFormData({
        name:        plant.name ?? '',
        price:       plant.price ?? '',
        purpose:     plant.purpose ?? '',
        images:      Array.isArray(plant.images) ? plant.images : plant.image ? [plant.image] : [],
        badges:      Array.isArray(plant.badges) ? plant.badges.join(', ') : '',
        description: plant.description ?? '',
        water:       plant.care?.water ?? '',
        light:       plant.care?.light ?? '',
        maintenance: plant.care?.maintenance ?? '',
        vastu:       plant.vastu ?? '',
        placement:   plant.placement ?? '',
        personality: plant.personality ?? '',
        perfectFor:  Array.isArray(plant.perfectFor) ? plant.perfectFor.join(', ') : '',
      });
    } else {
      setEditingId(null);
      setFormData(EMPTY_FORM);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData(EMPTY_FORM);
  };

  // ── Submit ────────────────────────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.images.length === 0) {
      toast.error('Please upload at least one image.');
      return;
    }

    setIsSubmitting(true);

    // Simulate brief async (mirrors real API latency feel)
    setTimeout(() => {
      const processedData = {
        name:        formData.name.trim(),
        price:       parseFloat(formData.price),
        purpose:     formData.purpose.trim(),
        image:       formData.images[0],          // primary image for cards
        images:      formData.images,             // full gallery
        badges:      formData.badges.split(',').map(b => b.trim()).filter(Boolean),
        description: formData.description.trim(),
        perfectFor:  formData.perfectFor.split(',').map(b => b.trim()).filter(Boolean),
        vastu:       formData.vastu.trim(),
        placement:   formData.placement.trim(),
        personality: formData.personality.trim(),
        care: {
          water:       formData.water.trim(),
          light:       formData.light.trim(),
          maintenance: formData.maintenance.trim(),
        },
      };

      if (editingId) {
        updatePlant(editingId, processedData);
        toast.success('Plant updated successfully!');
      } else {
        addPlant(processedData);
        toast.success('Plant added to inventory!');
      }

      setIsSubmitting(false);
      closeModal();
    }, 600);
  };

  // ── Delete ────────────────────────────────────────────────────────────────
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this plant?')) {
      deletePlant(id);
      toast.success('Plant deleted');
    }
  };

  const filteredPlants = plants.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div>
      {/* Header row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h2 className="text-xl font-heading font-bold text-forest-900">Inventory Management</h2>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-grow md:flex-grow-0 md:w-64">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-forest-400" />
            <input
              type="text"
              placeholder="Search inventory..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm"
            />
          </div>
          <button
            onClick={() => openModal()}
            className="bg-forest-900 hover:bg-forest-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center whitespace-nowrap"
          >
            <Plus size={16} className="mr-2" /> Add Plant
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-forest-100 text-forest-500 text-sm">
              <th className="pb-3 font-medium">Product</th>
              <th className="pb-3 font-medium">Price</th>
              <th className="pb-3 font-medium">Category / Purpose</th>
              <th className="pb-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPlants.length === 0 ? (
              <tr>
                <td colSpan="4" className="py-10 text-center text-forest-400 text-sm">
                  No plants found.
                </td>
              </tr>
            ) : (
              filteredPlants.map(plant => (
                <tr key={plant.id} className="border-b border-forest-50 hover:bg-forest-50/50 transition-colors">
                  <td className="py-4 flex items-center space-x-4">
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="w-12 h-12 rounded-lg object-cover bg-forest-50"
                    />
                    <span className="font-medium text-forest-900">{plant.name}</span>
                  </td>
                  <td className="py-4 text-forest-700">${plant.price.toFixed(2)}</td>
                  <td className="py-4">
                    <span className="inline-block px-2 py-1 bg-sage-light/20 text-sage-dark text-xs rounded-md">
                      {plant.purpose || 'General'}
                    </span>
                  </td>
                  <td className="py-4 text-right space-x-2">
                    <button
                      onClick={() => openModal(plant)}
                      className="p-2 text-forest-400 hover:text-forest-900 bg-white rounded-lg border border-forest-100 transition-colors"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(plant.id)}
                      className="p-2 text-red-400 hover:text-red-600 bg-white rounded-lg border border-red-100 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── Modal ── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-forest-900/40 backdrop-blur-sm"
            onClick={closeModal}
          />

          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-10 shadow-float">
            {/* Modal header */}
            <div className="sticky top-0 bg-white/90 backdrop-blur-md p-6 border-b border-forest-50 flex justify-between items-center z-20 rounded-t-3xl">
              <h3 className="text-xl font-heading font-bold text-forest-900">
                {editingId ? 'Edit Plant' : 'Add New Plant'}
              </h3>
              <button onClick={closeModal} className="text-forest-400 hover:text-forest-900 transition-colors">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-forest-800 mb-1">Plant Name *</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={e => set('name', e.target.value)}
                    placeholder="e.g. Monstera Deliciosa"
                    className="w-full px-4 py-2.5 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-medium text-forest-800 mb-1">Price ($) *</label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.price}
                    onChange={e => set('price', e.target.value)}
                    placeholder="0.00"
                    className="w-full px-4 py-2.5 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm"
                  />
                </div>

                {/* Purpose */}
                <div>
                  <label className="block text-sm font-medium text-forest-800 mb-1">Purpose *</label>
                  <input
                    required
                    type="text"
                    value={formData.purpose}
                    onChange={e => set('purpose', e.target.value)}
                    placeholder="e.g. Better Sleep, Productivity"
                    className="w-full px-4 py-2.5 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm"
                  />
                </div>

                {/* Personality */}
                <div>
                  <label className="block text-sm font-medium text-forest-800 mb-1">Personality Tag</label>
                  <input
                    type="text"
                    value={formData.personality}
                    onChange={e => set('personality', e.target.value)}
                    placeholder="e.g. Bold, Elegant, Rustic"
                    className="w-full px-4 py-2.5 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm"
                  />
                </div>

                {/* Image Upload — full width */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-forest-800 mb-2">
                    Plant Images * <span className="text-forest-400 font-normal">(first image used as primary)</span>
                  </label>

                  {/* Upload zone */}
                  <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-forest-200 rounded-xl cursor-pointer bg-offwhite hover:border-sage hover:bg-sage-light/10 transition-colors">
                    <ImagePlus size={24} className="text-forest-400 mb-2" />
                    <span className="text-sm text-forest-500">Click to upload images</span>
                    <span className="text-xs text-forest-400 mt-1">PNG, JPG, WEBP supported</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>

                  {/* Preview grid */}
                  {formData.images.length > 0 && (
                    <div className="flex flex-wrap gap-3 mt-4">
                      {formData.images.map((img, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={img}
                            alt={`Preview ${index + 1}`}
                            className="w-20 h-20 object-cover rounded-xl border-2 border-forest-100"
                          />
                          {/* Primary badge */}
                          {index === 0 && (
                            <span className="absolute bottom-1 left-1 bg-forest-900/80 text-white text-[9px] px-1.5 py-0.5 rounded-md font-medium">
                              Primary
                            </span>
                          )}
                          {/* Remove button */}
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow-sm transition-colors"
                          >
                            <X size={11} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Badges */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-forest-800 mb-1">Badges <span className="text-forest-400 font-normal">(comma separated)</span></label>
                  <input
                    type="text"
                    value={formData.badges}
                    onChange={e => set('badges', e.target.value)}
                    placeholder="Air Purifier, Low Maintenance, Beginner Friendly"
                    className="w-full px-4 py-2.5 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm"
                  />
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-forest-800 mb-1">Description *</label>
                  <textarea
                    required
                    rows="3"
                    value={formData.description}
                    onChange={e => set('description', e.target.value)}
                    placeholder="Brief description of the plant..."
                    className="w-full px-4 py-2.5 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm resize-none"
                  />
                </div>

                {/* Divider: Care & Details */}
                <div className="md:col-span-2 pt-2 border-t border-forest-50">
                  <h4 className="font-semibold text-forest-900 text-sm mb-1">Care & Details</h4>
                </div>

                {/* Watering */}
                <div>
                  <label className="block text-sm font-medium text-forest-800 mb-1">Watering</label>
                  <input
                    type="text"
                    value={formData.water}
                    onChange={e => set('water', e.target.value)}
                    placeholder="e.g. Every 1-2 weeks"
                    className="w-full px-4 py-2.5 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm"
                  />
                </div>

                {/* Light */}
                <div>
                  <label className="block text-sm font-medium text-forest-800 mb-1">Light</label>
                  <input
                    type="text"
                    value={formData.light}
                    onChange={e => set('light', e.target.value)}
                    placeholder="e.g. Bright indirect light"
                    className="w-full px-4 py-2.5 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm"
                  />
                </div>

                {/* Maintenance */}
                <div>
                  <label className="block text-sm font-medium text-forest-800 mb-1">Maintenance Level</label>
                  <input
                    type="text"
                    value={formData.maintenance}
                    onChange={e => set('maintenance', e.target.value)}
                    placeholder="e.g. Low, Medium, High"
                    className="w-full px-4 py-2.5 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm"
                  />
                </div>

                {/* Placement */}
                <div>
                  <label className="block text-sm font-medium text-forest-800 mb-1">Best Placement</label>
                  <input
                    type="text"
                    value={formData.placement}
                    onChange={e => set('placement', e.target.value)}
                    placeholder="e.g. Living Room, Bedroom"
                    className="w-full px-4 py-2.5 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm"
                  />
                </div>

                {/* Vastu */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-forest-800 mb-1">Vastu Benefits</label>
                  <input
                    type="text"
                    value={formData.vastu}
                    onChange={e => set('vastu', e.target.value)}
                    placeholder="e.g. Brings positive energy, Attracts prosperity"
                    className="w-full px-4 py-2.5 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm"
                  />
                </div>

                {/* Perfect For */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-forest-800 mb-1">Perfect For <span className="text-forest-400 font-normal">(comma separated)</span></label>
                  <input
                    type="text"
                    value={formData.perfectFor}
                    onChange={e => set('perfectFor', e.target.value)}
                    placeholder="Beginners, Offices, Gifts"
                    className="w-full px-4 py-2.5 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm"
                  />
                </div>

              </div>

              {/* Footer actions */}
              <div className="flex justify-end items-center space-x-4 pt-6 border-t border-forest-50">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-2.5 text-forest-700 font-medium hover:text-forest-900 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`px-6 py-2.5 rounded-xl font-medium text-sm flex items-center transition-all shadow-soft ${
                    isSubmitting
                      ? 'bg-forest-700 text-white cursor-not-allowed opacity-80'
                      : 'bg-forest-900 hover:bg-forest-800 text-white'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                      </svg>
                      Saving...
                    </>
                  ) : (
                    <>
                      <CheckCircle size={16} className="mr-2" />
                      {editingId ? 'Save Changes' : 'Add Plant'}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlantManager;