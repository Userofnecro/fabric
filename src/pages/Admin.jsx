import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useSiteSettings, DEFAULT_SETTINGS } from '../context/SiteSettingsContext';
import {
    Plus, Pencil, Trash2, X, Check, Package, ArrowUpRight,
    RotateCcw, ImageOff, Settings2
} from 'lucide-react';
import './Admin.css';

// ─── PRODUCT FORM ───────────────────────────────────────────────────────────

const EMPTY_FORM = {
    name: '', price: '', originalPrice: '', category: '', badge: '',
    image: '', colors: '#1a1714', sizes: 'XS,S,M,L,XL',
    description: '', material: '', rating: '4.8', reviews: '0', tags: '',
};

function parseForm(form) {
    return {
        name: form.name.trim(),
        price: parseFloat(form.price) || 0,
        originalPrice: form.originalPrice ? parseFloat(form.originalPrice) : null,
        category: form.category.trim() || 'Uncategorized',
        badge: form.badge || null,
        image: form.image.trim() || null,
        colors: form.colors.split(',').map(c => c.trim()).filter(Boolean),
        sizes: form.sizes.split(',').map(s => s.trim()).filter(Boolean),
        description: form.description.trim(),
        material: form.material.trim(),
        rating: parseFloat(form.rating) || 4.8,
        reviews: parseInt(form.reviews, 10) || 0,
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
    };
}

// ─── SETTINGS FORM ──────────────────────────────────────────────────────────

function SettingsPanel() {
    const { settings, updateSettings, resetSettings } = useSiteSettings();
    const [form, setForm] = useState({ ...settings });
    const [saved, setSaved] = useState(false);

    // Keep form in sync if settings reset externally
    useEffect(() => { setForm({ ...settings }); }, [settings]);

    function handleChange(e) {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        updateSettings(form);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    }

    function handleReset() {
        if (window.confirm('Reset all site text to defaults?')) {
            resetSettings();
        }
    }

    const field = (label, name, opts = {}) => (
        <div className="admin__field">
            <label className="admin__label">{label}</label>
            {opts.textarea
                ? <textarea name={name} className="admin__input admin__textarea" value={form[name] ?? ''} onChange={handleChange} rows={opts.rows || 3} />
                : <input name={name} className="admin__input" value={form[name] ?? ''} onChange={handleChange} placeholder={opts.placeholder || ''} />
            }
            {opts.hint && <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{opts.hint}</p>}
        </div>
    );

    return (
        <div className="admin__form-view">
            <div className="admin__topbar">
                <div>
                    <h1 className="admin__page-title">Site Settings</h1>
                    <p className="admin__page-sub">Edit all website text — changes apply instantly</p>
                </div>
                <button type="button" className="admin__cancel-btn" onClick={handleReset}>
                    <RotateCcw size={14} /> Reset Defaults
                </button>
            </div>

            <form className="admin__form" onSubmit={handleSubmit}>
                <div className="admin__form-grid">
                    {/* LEFT COLUMN */}
                    <div className="admin__form-col">

                        <div className="admin__field-group">
                            <h3 className="admin__group-title">Brand</h3>
                            {field('Brand Name', 'brandName', { placeholder: 'FABRIC' })}
                        </div>

                        <div className="admin__field-group">
                            <h3 className="admin__group-title">Hero Section</h3>
                            {field('Eyebrow (small text above title)', 'heroEyebrow', { placeholder: 'Spring / Summer 2026' })}
                            {field('Title', 'heroTitle', { placeholder: 'Dress the' })}
                            {field('Title — italic word', 'heroTitleEm', { placeholder: 'extraordinary' })}
                            {field('Subtitle', 'heroSubtitle', { textarea: true, rows: 2 })}
                            {field('Primary Button', 'heroPrimaryBtn', { placeholder: 'Explore Collection' })}
                            {field('Secondary Button', 'heroSecondaryBtn', { placeholder: 'New Arrivals' })}
                        </div>

                        <div className="admin__field-group">
                            <h3 className="admin__group-title">Scrolling Ticker</h3>
                            {field('Ticker Items', 'tickerItems', {
                                textarea: true, rows: 3,
                                hint: 'Comma-separated. Each item scrolls across the banner.',
                            })}
                        </div>

                        <div className="admin__field-group">
                            <h3 className="admin__group-title">Stats Banner</h3>
                            <div className="admin__row-2">
                                {field('Value 1', 'stat1Value', { placeholder: '100%' })}
                                {field('Label 1', 'stat1Label', { placeholder: 'Natural Materials' })}
                            </div>
                            <div className="admin__row-2">
                                {field('Value 2', 'stat2Value', { placeholder: '15+' })}
                                {field('Label 2', 'stat2Label', { placeholder: 'Countries Shipped' })}
                            </div>
                            <div className="admin__row-2">
                                {field('Value 3', 'stat3Value', { placeholder: '50K+' })}
                                {field('Label 3', 'stat3Label', { placeholder: 'Happy Customers' })}
                            </div>
                            <div className="admin__row-2">
                                {field('Value 4', 'stat4Value', { placeholder: 'SS26' })}
                                {field('Label 4', 'stat4Label', { placeholder: 'Latest Collection' })}
                            </div>
                        </div>

                    </div>

                    {/* RIGHT COLUMN */}
                    <div className="admin__form-col">

                        <div className="admin__field-group">
                            <h3 className="admin__group-title">Featured Products Section</h3>
                            {field('Section Label', 'featuredLabel', { placeholder: 'Curated Selection' })}
                            {field('Title', 'featuredTitle', { placeholder: 'Featured' })}
                            {field('Title — italic word', 'featuredTitleEm', { placeholder: 'Pieces' })}
                        </div>

                        <div className="admin__field-group">
                            <h3 className="admin__group-title">Editorial / Story Banner</h3>
                            {field('Section Label', 'editorialLabel', { placeholder: 'The Fabric Story' })}
                            {field('Title', 'editorialTitle', { placeholder: 'Where craft meets' })}
                            {field('Title — italic word', 'editorialTitleEm', { placeholder: 'modernity' })}
                            {field('Paragraph Text', 'editorialText', { textarea: true, rows: 4 })}
                            {field('Button Label', 'editorialBtn', { placeholder: 'Our Story' })}
                        </div>

                        <div className="admin__field-group">
                            <h3 className="admin__group-title">CTA Banner</h3>
                            {field('Label', 'ctaLabel', { placeholder: 'Exclusive Access' })}
                            {field('Title', 'ctaTitle', { placeholder: 'Join the Fabric' })}
                            {field('Title — italic word', 'ctaTitleEm', { placeholder: 'Collective' })}
                            {field('Subtitle', 'ctaText', { placeholder: 'Get early access to new drops...' })}
                            {field('Button Label', 'ctaBtn', { placeholder: 'Shop Collection' })}
                        </div>

                        <div className="admin__field-group">
                            <h3 className="admin__group-title">Footer</h3>
                            {field('Tagline', 'footerTagline', { placeholder: 'Dress the' })}
                            {field('Tagline — italic word', 'footerTaglineEm', { placeholder: 'extraordinary' })}
                            {field('Description', 'footerDesc', { textarea: true, rows: 2 })}
                            {field('Copyright Line', 'footerCopyright', { placeholder: '© 2026 Fabric. All rights reserved.' })}
                        </div>

                    </div>
                </div>

                <div className="admin__form-footer">
                    <button type="submit" className={`btn-primary admin__save-btn ${saved ? 'saved' : ''}`}>
                        {saved ? <><Check size={16} /> Saved!</> : <><Check size={16} /> Save Settings</>}
                    </button>
                </div>
            </form>
        </div>
    );
}

// ─── MAIN ADMIN ──────────────────────────────────────────────────────────────

export default function Admin() {
    const { products, addProduct, editProduct, deleteProduct, resetToSeed } = useProducts();
    const [tab, setTab] = useState('products');   // 'products' | 'settings'
    const [mode, setMode] = useState('list');      // 'list' | 'add' | 'edit'
    const [editId, setEditId] = useState(null);
    const [form, setForm] = useState(EMPTY_FORM);
    const [saved, setSaved] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    useEffect(() => {
        if (mode === 'edit' && editId != null) {
            const p = products.find(x => x.id === editId);
            if (p) {
                setForm({
                    name: p.name,
                    price: String(p.price),
                    originalPrice: p.originalPrice != null ? String(p.originalPrice) : '',
                    category: p.category,
                    badge: p.badge || '',
                    image: p.image || '',
                    colors: (p.colors || []).join(', '),
                    sizes: (p.sizes || []).join(', '),
                    description: p.description || '',
                    material: p.material || '',
                    rating: String(p.rating || 4.8),
                    reviews: String(p.reviews || 0),
                    tags: (p.tags || []).join(', '),
                });
            }
        }
    }, [mode, editId, products]);

    function handleChange(e) {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        const parsed = parseForm(form);
        if (!parsed.name || !parsed.price) return;
        if (mode === 'add') { addProduct(parsed); }
        else { editProduct(editId, parsed); }
        setSaved(true);
        setTimeout(() => { setSaved(false); setMode('list'); setForm(EMPTY_FORM); setEditId(null); }, 1200);
    }

    function startEdit(id) { setEditId(id); setMode('edit'); }

    function confirmDelete(id) {
        if (deleteConfirm === id) { deleteProduct(id); setDeleteConfirm(null); }
        else { setDeleteConfirm(id); }
    }

    function cancelForm() { setMode('list'); setForm(EMPTY_FORM); setEditId(null); }

    return (
        <div className="admin">
            {/* SIDEBAR */}
            <aside className="admin__sidebar">
                <Link to="/" className="admin__back">
                    <ArrowUpRight size={14} />
                    View Site
                </Link>
                <div className="admin__logo">FABRIC<br /><span>Admin</span></div>
                <nav className="admin__nav">
                    <button
                        className={`admin__nav-item ${tab === 'products' ? 'active' : ''}`}
                        onClick={() => { setTab('products'); setMode('list'); setEditId(null); }}
                    >
                        <Package size={16} />
                        Products
                        <span className="admin__badge">{products.length}</span>
                    </button>
                    <button
                        className={`admin__nav-item ${tab === 'settings' ? 'active' : ''}`}
                        onClick={() => setTab('settings')}
                    >
                        <Settings2 size={16} />
                        Site Settings
                    </button>
                </nav>
                <button className="admin__reset" onClick={resetToSeed}>
                    <RotateCcw size={13} />
                    Reset products
                </button>
            </aside>

            {/* MAIN */}
            <main className="admin__main">

                {/* ── SETTINGS TAB ── */}
                {tab === 'settings' && <SettingsPanel />}

                {/* ── PRODUCTS: LIST ── */}
                {tab === 'products' && mode === 'list' && (
                    <>
                        <div className="admin__topbar">
                            <div>
                                <h1 className="admin__page-title">Products</h1>
                                <p className="admin__page-sub">{products.length} items in your catalogue</p>
                            </div>
                            <button className="btn-primary admin__add-btn" onClick={() => { setMode('add'); setForm(EMPTY_FORM); }}>
                                <Plus size={16} />
                                Add Product
                            </button>
                        </div>

                        <div className="admin__table-wrap">
                            <table className="admin__table">
                                <thead>
                                    <tr>
                                        <th>Image</th>
                                        <th>Name</th>
                                        <th>Category</th>
                                        <th>Price</th>
                                        <th>Badge</th>
                                        <th>Rating</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map(p => (
                                        <tr key={p.id} className={deleteConfirm === p.id ? 'deleting' : ''}>
                                            <td>
                                                <div className="admin__thumb">
                                                    {p.image
                                                        ? <img src={p.image} alt={p.name} onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                                                        : null
                                                    }
                                                    <span className="admin__thumb-fallback" style={{ display: p.image ? 'none' : 'flex' }}>
                                                        <ImageOff size={16} />
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="admin__name">{p.name}</td>
                                            <td><span className="admin__cat-pill">{p.category}</span></td>
                                            <td className="admin__price">
                                                ${p.price}
                                                {p.originalPrice && <s>${p.originalPrice}</s>}
                                            </td>
                                            <td>
                                                {p.badge
                                                    ? <span className={`admin__badge-pill badge--${p.badge.toLowerCase()}`}>{p.badge}</span>
                                                    : <span className="admin__no-badge">—</span>
                                                }
                                            </td>
                                            <td className="admin__rating">★ {p.rating}</td>
                                            <td className="admin__actions-col">
                                                <button className="admin__action-btn edit" onClick={() => startEdit(p.id)} title="Edit">
                                                    <Pencil size={14} />
                                                </button>
                                                <button
                                                    className={`admin__action-btn delete ${deleteConfirm === p.id ? 'confirm' : ''}`}
                                                    onClick={() => confirmDelete(p.id)}
                                                    title={deleteConfirm === p.id ? 'Click again to confirm' : 'Delete'}
                                                >
                                                    {deleteConfirm === p.id ? <Check size={14} /> : <Trash2 size={14} />}
                                                </button>
                                                {deleteConfirm === p.id && (
                                                    <button className="admin__action-btn" onClick={() => setDeleteConfirm(null)} title="Cancel">
                                                        <X size={14} />
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* ── PRODUCTS: ADD / EDIT ── */}
                {tab === 'products' && (mode === 'add' || mode === 'edit') && (
                    <div className="admin__form-view">
                        <div className="admin__topbar">
                            <div>
                                <h1 className="admin__page-title">{mode === 'add' ? 'Add Product' : 'Edit Product'}</h1>
                                <p className="admin__page-sub">{mode === 'add' ? 'Fill in the details below' : `Editing: ${products.find(p => p.id === editId)?.name}`}</p>
                            </div>
                            <button className="admin__cancel-btn" onClick={cancelForm}>
                                <X size={16} /> Cancel
                            </button>
                        </div>

                        <form className="admin__form" onSubmit={handleSubmit}>
                            <div className="admin__form-grid">
                                {/* LEFT */}
                                <div className="admin__form-col">
                                    <div className="admin__field-group">
                                        <h3 className="admin__group-title">Basic Info</h3>
                                        <div className="admin__field">
                                            <label className="admin__label">Product Name *</label>
                                            <input name="name" className="admin__input" value={form.name} onChange={handleChange} placeholder="e.g. Merino Wool Tee" required />
                                        </div>
                                        <div className="admin__field">
                                            <label className="admin__label">Description</label>
                                            <textarea name="description" className="admin__input admin__textarea" value={form.description} onChange={handleChange} placeholder="Describe the product..." rows={4} />
                                        </div>
                                        <div className="admin__field">
                                            <label className="admin__label">Material</label>
                                            <input name="material" className="admin__input" value={form.material} onChange={handleChange} placeholder="e.g. 100% Cotton" />
                                        </div>
                                    </div>

                                    <div className="admin__field-group">
                                        <h3 className="admin__group-title">Pricing</h3>
                                        <div className="admin__row-2">
                                            <div className="admin__field">
                                                <label className="admin__label">Price (USD) *</label>
                                                <input name="price" type="number" min="0" step="0.01" className="admin__input" value={form.price} onChange={handleChange} placeholder="250" required />
                                            </div>
                                            <div className="admin__field">
                                                <label className="admin__label">Original Price (if on sale)</label>
                                                <input name="originalPrice" type="number" min="0" step="0.01" className="admin__input" value={form.originalPrice} onChange={handleChange} placeholder="Leave blank if not on sale" />
                                            </div>
                                        </div>
                                        <div className="admin__row-2">
                                            <div className="admin__field">
                                                <label className="admin__label">Rating (0–5)</label>
                                                <input name="rating" type="number" min="0" max="5" step="0.1" className="admin__input" value={form.rating} onChange={handleChange} />
                                            </div>
                                            <div className="admin__field">
                                                <label className="admin__label">Review Count</label>
                                                <input name="reviews" type="number" min="0" className="admin__input" value={form.reviews} onChange={handleChange} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="admin__field-group">
                                        <h3 className="admin__group-title">Variants</h3>
                                        <div className="admin__field">
                                            <label className="admin__label">Sizes <span className="admin__hint">(comma-separated)</span></label>
                                            <input name="sizes" className="admin__input" value={form.sizes} onChange={handleChange} placeholder="XS, S, M, L, XL" />
                                        </div>
                                        <div className="admin__field">
                                            <label className="admin__label">Color Swatches <span className="admin__hint">(hex codes, comma-separated)</span></label>
                                            <input name="colors" className="admin__input" value={form.colors} onChange={handleChange} placeholder="#ffffff, #000000, #c9a96e" />
                                            <div className="admin__color-preview">
                                                {form.colors.split(',').map((c, i) => (
                                                    <span key={i} className="admin__color-dot" style={{ background: c.trim() }} title={c.trim()} />
                                                ))}
                                            </div>
                                        </div>
                                        <div className="admin__field">
                                            <label className="admin__label">Tags <span className="admin__hint">(comma-separated)</span></label>
                                            <input name="tags" className="admin__input" value={form.tags} onChange={handleChange} placeholder="new, bestseller, summer" />
                                        </div>
                                    </div>
                                </div>

                                {/* RIGHT */}
                                <div className="admin__form-col">
                                    <div className="admin__field-group">
                                        <h3 className="admin__group-title">Image</h3>
                                        <div className="admin__field">
                                            <label className="admin__label">Image URL or /filename.png</label>
                                            <input name="image" className="admin__input" value={form.image} onChange={handleChange} placeholder="/myproduct.png or https://..." />
                                        </div>
                                        <div className="admin__img-preview">
                                            {form.image ? (
                                                <img src={form.image} alt="Preview" onError={e => e.target.style.opacity = '0.2'} />
                                            ) : (
                                                <div className="admin__img-empty">
                                                    <ImageOff size={32} />
                                                    <p>Image preview</p>
                                                </div>
                                            )}
                                        </div>
                                        <p className="admin__tip">
                                            💡 Put your image file in the <code>public/</code> folder and reference it as <code>/filename.png</code>
                                        </p>
                                    </div>

                                    <div className="admin__field-group">
                                        <h3 className="admin__group-title">Cataloguing</h3>
                                        <div className="admin__field">
                                            <label className="admin__label">Category</label>
                                            <input name="category" className="admin__input" list="admin-cats" value={form.category} onChange={handleChange} placeholder="Tops, Bottoms, Dresses..." />
                                            <datalist id="admin-cats">
                                                {['Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Accessories'].map(c => <option key={c} value={c} />)}
                                            </datalist>
                                        </div>
                                        <div className="admin__field">
                                            <label className="admin__label">Badge</label>
                                            <select name="badge" className="admin__input admin__select" value={form.badge} onChange={handleChange}>
                                                <option value="">None</option>
                                                <option value="New">New</option>
                                                <option value="Featured">Featured</option>
                                                <option value="Sale">Sale</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="admin__form-footer">
                                <button type="button" className="admin__cancel-btn" onClick={cancelForm}>Cancel</button>
                                <button type="submit" className={`btn-primary admin__save-btn ${saved ? 'saved' : ''}`}>
                                    {saved ? <><Check size={16} /> Saved!</> : <>{mode === 'add' ? <><Plus size={16} /> Add Product</> : <><Check size={16} /> Save Changes</>}</>}
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </main>
        </div>
    );
}
