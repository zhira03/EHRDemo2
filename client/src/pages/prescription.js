import React, { useState, useEffect, useContext } from 'react';
import { prescriptionService, patientService, drugService } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// ── Icons ─────────────────────────────────────────────────────────────────
const PillIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.5 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H20a2 2 0 0 1 2 2v3" />
    <circle cx="18" cy="18" r="3" />
    <path d="m21.7 14.3-3.4 3.4" />
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const TrashIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const WarnIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

// ── Styles ────────────────────────────────────────────────────────────────
const STYLES = `
  .rx-section { margin-top: 24px; }

  /* Section card */
  .rx-card {
    background: var(--card-bg, #fff);
    border: 1px solid var(--border, #e5e7eb);
    border-radius: 12px;
    overflow: hidden;
  }
  .rx-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border, #e5e7eb);
  }
  .rx-card-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 600;
    color: var(--text, #111827);
  }
  .rx-add-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 7px 14px;
    background: #2563eb;
    color: #fff;
    border: none;
    border-radius: 7px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.15s;
  }
  .rx-add-btn:hover { background: #1d4ed8; }

  /* Table */
  .rx-table { width: 100%; border-collapse: collapse; }
  .rx-table th {
    padding: 10px 16px;
    text-align: left;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--text-muted, #6b7280);
    background: var(--surface, #f9fafb);
    border-bottom: 1px solid var(--border, #e5e7eb);
  }
  .rx-table td {
    padding: 12px 16px;
    font-size: 13px;
    color: var(--text, #111827);
    border-bottom: 1px solid var(--border-light, #f3f4f6);
    vertical-align: middle;
  }
  .rx-table tr:last-child td { border-bottom: none; }
  .rx-table tr:hover td { background: var(--surface, #f9fafb); }

  .rx-patient-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 500;
  }
  .rx-avatar {
    width: 26px; height: 26px;
    border-radius: 50%;
    background: #dbeafe;
    color: #1d4ed8;
    font-size: 10px;
    font-weight: 700;
    display: flex; align-items: center; justify-content: center;
  }
  .rx-drug-list { display: flex; flex-wrap: wrap; gap: 4px; }
  .rx-drug-tag {
    padding: 2px 8px;
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    border-radius: 20px;
    font-size: 11px;
    color: #166534;
    font-weight: 500;
  }
  .rx-status {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    text-transform: capitalize;
  }
  .rx-status.active   { background: #dcfce7; color: #166534; }
  .rx-status.pending  { background: #fef9c3; color: #854d0e; }
  .rx-status.expired  { background: #f3f4f6; color: #6b7280; }
  .rx-status.dispensed { background: #dbeafe; color: #1d4ed8; }

  .rx-edit-btn {
    padding: 5px 10px;
    border: 1px solid var(--border, #e5e7eb);
    border-radius: 6px;
    background: transparent;
    cursor: pointer;
    color: var(--text-muted, #6b7280);
    display: inline-flex; align-items: center; gap: 4px;
    font-size: 12px;
    transition: all 0.15s;
  }
  .rx-edit-btn:hover { border-color: #2563eb; color: #2563eb; background: #eff6ff; }

  .rx-empty {
    padding: 40px;
    text-align: center;
    color: var(--text-muted, #6b7280);
    font-size: 13px;
  }

  /* ── Overlay / Modal ── */
  .rx-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.4);
    backdrop-filter: blur(2px);
    z-index: 1000;
    display: flex; align-items: center; justify-content: center;
    padding: 20px;
    animation: rx-fade-in 0.15s ease;
  }
  @keyframes rx-fade-in { from { opacity:0 } to { opacity:1 } }

  .rx-modal {
    background: var(--card-bg, #fff);
    border-radius: 16px;
    width: 100%; max-width: 680px;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 25px 60px rgba(0,0,0,0.2);
    animation: rx-slide-up 0.2s ease;
  }
  @keyframes rx-slide-up { from { transform: translateY(16px); opacity:0 } to { transform: translateY(0); opacity:1 } }

  .rx-modal-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 24px;
    border-bottom: 1px solid var(--border, #e5e7eb);
    position: sticky; top: 0;
    background: var(--card-bg, #fff);
    z-index: 1;
  }
  .rx-modal-title { font-size: 16px; font-weight: 700; color: var(--text, #111827); }
  .rx-modal-close {
    padding: 6px; border: none; background: none; cursor: pointer;
    color: var(--text-muted, #6b7280); border-radius: 6px;
    transition: background 0.15s;
  }
  .rx-modal-close:hover { background: var(--surface, #f3f4f6); color: #111827; }

  .rx-modal-body { padding: 24px; display: flex; flex-direction: column; gap: 18px; }

  /* Form fields */
  .rx-field { display: flex; flex-direction: column; gap: 5px; }
  .rx-field label { font-size: 12px; font-weight: 600; color: var(--text-muted, #6b7280); text-transform: uppercase; letter-spacing: 0.04em; }
  .rx-field select,
  .rx-field textarea,
  .rx-field input {
    padding: 9px 12px;
    border: 1px solid var(--border, #e5e7eb);
    border-radius: 8px;
    font-size: 13px;
    color: var(--text, #111827);
    background: var(--card-bg, #fff);
    outline: none;
    transition: border-color 0.15s;
    font-family: inherit;
  }
  .rx-field select:focus,
  .rx-field textarea:focus,
  .rx-field input:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,0.08); }
  .rx-field textarea { resize: vertical; min-height: 72px; }

  .rx-row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }
  @media (max-width: 540px) { .rx-row { grid-template-columns: 1fr; } }

  /* Drug autocomplete */
  .rx-drug-wrap { position: relative; }
  .rx-drug-suggestions {
    position: absolute; top: calc(100% + 4px); left: 0; right: 0;
    background: var(--card-bg, #fff);
    border: 1px solid var(--border, #e5e7eb);
    border-radius: 8px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.1);
    z-index: 100;
    max-height: 180px; overflow-y: auto;
  }
  .rx-drug-option {
    padding: 10px 14px; cursor: pointer; font-size: 13px;
    border-bottom: 1px solid var(--border-light, #f3f4f6);
    transition: background 0.1s;
  }
  .rx-drug-option:last-child { border-bottom: none; }
  .rx-drug-option:hover { background: #eff6ff; }
  .rx-drug-option strong { color: var(--text, #111827); }
  .rx-drug-option span { color: var(--text-muted, #6b7280); font-size: 12px; }

  /* Medication block */
  .rx-med-block {
    border: 1px solid var(--border, #e5e7eb);
    border-radius: 10px;
    padding: 16px;
    display: flex; flex-direction: column; gap: 12px;
    background: var(--surface, #f9fafb);
    position: relative;
  }
  .rx-med-head {
    display: flex; align-items: center; justify-content: space-between;
    font-size: 13px; font-weight: 600; color: var(--text, #111827);
  }
  .rx-remove-btn {
    padding: 4px 8px; border: 1px solid #fecaca; background: #fff;
    color: #dc2626; border-radius: 6px; cursor: pointer;
    display: inline-flex; align-items: center; gap: 4px; font-size: 12px;
    transition: all 0.15s;
  }
  .rx-remove-btn:hover { background: #fef2f2; }

  .rx-selected-drug {
    padding: 6px 10px; background: #eff6ff;
    border: 1px solid #bfdbfe; border-radius: 6px;
    font-size: 12px; color: #1d4ed8; font-weight: 500;
  }

  /* Interactions */
  .rx-interactions {
    padding: 12px 14px;
    background: #fffbeb;
    border: 1px solid #fde68a;
    border-radius: 8px;
    display: flex; flex-direction: column; gap: 6px;
  }
  .rx-interactions-title {
    display: flex; align-items: center; gap: 6px;
    font-size: 13px; font-weight: 600; color: #92400e;
  }
  .rx-interaction-item { font-size: 12px; color: #78350f; padding-left: 22px; }

  /* Modal footer */
  .rx-modal-footer {
    display: flex; justify-content: flex-end; gap: 10px;
    padding: 16px 24px;
    border-top: 1px solid var(--border, #e5e7eb);
    position: sticky; bottom: 0;
    background: var(--card-bg, #fff);
  }
  .rx-btn-cancel {
    padding: 9px 18px; border: 1px solid var(--border, #e5e7eb);
    background: transparent; border-radius: 8px;
    font-size: 13px; font-weight: 500; cursor: pointer;
    color: var(--text-muted, #6b7280); transition: all 0.15s;
  }
  .rx-btn-cancel:hover { background: var(--surface, #f3f4f6); }
  .rx-btn-submit {
    padding: 9px 22px; background: #2563eb; color: #fff;
    border: none; border-radius: 8px;
    font-size: 13px; font-weight: 600; cursor: pointer;
    transition: background 0.15s;
  }
  .rx-btn-submit:hover { background: #1d4ed8; }
  .rx-btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }

  .rx-add-med-btn {
    display: flex; align-items: center; gap: 6px;
    padding: 9px 14px; width: 100%;
    border: 1.5px dashed var(--border, #d1d5db);
    background: transparent; border-radius: 8px;
    font-size: 13px; font-weight: 500; cursor: pointer;
    color: var(--text-muted, #6b7280); justify-content: center;
    transition: all 0.15s;
  }
  .rx-add-med-btn:hover { border-color: #2563eb; color: #2563eb; background: #eff6ff; }

  .rx-section-label {
    font-size: 13px; font-weight: 700;
    color: var(--text, #111827);
    padding-bottom: 4px;
    border-bottom: 2px solid #2563eb;
    display: inline-block;
  }
`;

// ── Helpers ───────────────────────────────────────────────────────────────
const getInitials = (name = '') =>
  name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

const BLANK_MED = { drug: '', drugName: '', dosage: '', frequency: '', duration: '', instructions: '' };

// ── Medication Block ──────────────────────────────────────────────────────
const MedicationBlock = ({ med, index, onUpdate, onRemove, onDrugSearch, drugSuggestions, onSelectDrug, showSuggestions, setShowSuggestions }) => (
  <div className="rx-med-block">
    <div className="rx-med-head">
      <span>Medication {index + 1}</span>
      {index > 0 && (
        <button type="button" className="rx-remove-btn" onClick={() => onRemove(index)}>
          <TrashIcon /> Remove
        </button>
      )}
    </div>

    {/* Drug search */}
    <div className="rx-field">
      <label>Drug Name</label>
      <div className="rx-drug-wrap">
        <input
          placeholder="Search drug..."
          defaultValue={med.drugName}
          onChange={(e) => {
            onUpdate(index, 'drugName', e.target.value);
            onDrugSearch(index, e.target.value);
          }}
          onFocus={() => setShowSuggestions(index)}
        />
        {showSuggestions === index && drugSuggestions.length > 0 && (
          <div className="rx-drug-suggestions">
            {drugSuggestions.map(drug => (
              <div
                key={drug._id}
                className="rx-drug-option"
                onMouseDown={(e) => { e.preventDefault(); onSelectDrug(index, drug); }}
              >
                <strong>{drug.name}</strong>{' '}
                <span>({drug.genericName})</span>
              </div>
            ))}
          </div>
        )}
      </div>
      {med.drug && <div className="rx-selected-drug">✓ {med.drugName || med.drug}</div>}
    </div>

    <div className="rx-row">
      <div className="rx-field">
        <label>Dosage</label>
        <input
          placeholder="e.g. 500mg"
          value={med.dosage}
          onChange={(e) => onUpdate(index, 'dosage', e.target.value)}
        />
      </div>
      <div className="rx-field">
        <label>Frequency</label>
        <input
          placeholder="e.g. 3x daily"
          value={med.frequency}
          onChange={(e) => onUpdate(index, 'frequency', e.target.value)}
        />
      </div>
      <div className="rx-field">
        <label>Duration</label>
        <input
          placeholder="e.g. 7 days"
          value={med.duration}
          onChange={(e) => onUpdate(index, 'duration', e.target.value)}
        />
      </div>
    </div>

    <div className="rx-field">
      <label>Instructions</label>
      <textarea
        placeholder="Special instructions..."
        value={med.instructions}
        onChange={(e) => onUpdate(index, 'instructions', e.target.value)}
      />
    </div>
  </div>
);

// ── Modal ─────────────────────────────────────────────────────────────────
const PrescriptionModal = ({ onClose, existing }) => {
    
  const isEdit = !!existing;
  const [formData, setFormData] = useState({
    patientId: existing?.patientId || '',
    diagnosis: existing?.diagnosis || '',
    medications: existing?.medications?.length
      ? existing.medications.map(m => ({ ...BLANK_MED, ...m }))
      : [{ ...BLANK_MED }],
    notes: existing?.notes || '',
    refills: existing?.refills ?? 0,
  });
  const [patients, setPatients] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [drugs, setDrugs] = useState([]);
  const [interactions, setInteractions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  React.useEffect(() => {
      loadPatients();
      loadPrescriptions();
    }, []);
  
    const loadPatients = async () => {
      try {
        const res = await patientService.getAll();
        setPatients(res.data);
      } catch (error) {
        console.error('Error loading patients:', error);
      }
    };

    const loadPrescriptions = async ()=>{
        try {
            const res = await prescriptionService.getByDoctor(user.id);
            setPrescriptions(res.data);
        } catch{
            console.error('Error loading prescriptions:', error);
        }
    };

  const handleDrugSearch = async (idx, value) => {
    if (value.length > 2) {
      try {
        const res = await drugService.getAll(value);
        setDrugs(res.data);
      } catch { setDrugs([]); }
    } else {
      setDrugs([]);
    }
  };

  const handleSelectDrug = (idx, drug) => {
    const meds = [...formData.medications];
    meds[idx] = { ...meds[idx], drug: drug._id, drugName: `${drug.name} (${drug.genericName})` };
    setFormData({ ...formData, medications: meds });
    setShowSuggestions(null);
    setDrugs([]);
    checkInteractions(meds);
  };

  const checkInteractions = async (meds) => {
    const ids = meds.map(m => m.drug).filter(Boolean);
    if (ids.length >= 2) {
      try {
        const res = await drugService.checkInteractions({ drugIds: ids });
        setInteractions(res.data.interactions || []);
      } catch { setInteractions([]); }
    } else {
      setInteractions([]);
    }
  };

  const updateMed = (idx, field, value) => {
    const meds = [...formData.medications];
    meds[idx] = { ...meds[idx], [field]: value };
    setFormData({ ...formData, medications: meds });
  };

  const removeMed = (idx) => {
    const meds = formData.medications.filter((_, i) => i !== idx);
    setFormData({ ...formData, medications: meds });
    checkInteractions(meds);
  };

  const handleSubmit = async () => {
    if (!formData.patientId) { setError('Please select a patient.'); return; }
    if (!formData.diagnosis.trim()) { setError('Please enter a diagnosis.'); return; }
    if (formData.medications.some(m => !m.drug)) { setError('Please select a drug for each medication.'); return; }
    setError('');
    setLoading(true);
    try {
      await prescriptionService.create(formData);
      alert('Prescription created successfully!');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rx-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="rx-modal">
        <div className="rx-modal-header">
          <div className="rx-modal-title">
            {isEdit ? 'Update Prescription' : 'New Prescription'}
          </div>
          <button className="rx-modal-close" onClick={onClose}><CloseIcon /></button>
        </div>

        <div className="rx-modal-body">
          {/* Patient */}
          <div className="rx-field">
            <label>Patient</label>
            <select
              required
              value={formData.patientId}
              onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
            >
              <option value="">— Select a patient —</option>
              {patients.map(p => (
                <option key={p._id} value={p._id}>{p.user?.name} — {p.user?.email}</option>
              ))}
            </select>
          </div>

          {/* Diagnosis */}
          <div className="rx-field">
            <label>Diagnosis</label>
            <textarea
              required
              placeholder="Enter diagnosis..."
              value={formData.diagnosis}
              onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
            />
          </div>

          {/* Medications */}
          <div>
            <span className="rx-section-label">Medications</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
              {formData.medications.map((med, idx) => (
                <MedicationBlock
                  key={idx}
                  med={med}
                  index={idx}
                  onUpdate={updateMed}
                  onRemove={removeMed}
                  onDrugSearch={handleDrugSearch}
                  drugSuggestions={drugs}
                  onSelectDrug={handleSelectDrug}
                  showSuggestions={showSuggestions}
                  setShowSuggestions={setShowSuggestions}
                />
              ))}
              <button
                type="button"
                className="rx-add-med-btn"
                onClick={() => setFormData({ ...formData, medications: [...formData.medications, { ...BLANK_MED }] })}
              >
                <PlusIcon /> Add Another Medication
              </button>
            </div>
          </div>

          {/* Interactions warning */}
          {interactions.length > 0 && (
            <div className="rx-interactions">
              <div className="rx-interactions-title"><WarnIcon /> Potential Drug Interactions Detected</div>
              {interactions.map((int, i) => (
                <div key={i} className="rx-interaction-item">
                  <strong>{int.drug1} + {int.drug2}:</strong> {int.description} ({int.severity})
                </div>
              ))}
            </div>
          )}

          {/* Notes + Refills */}
          <div className="rx-field">
            <label>Notes</label>
            <textarea
              placeholder="Additional notes..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
          </div>

          <div className="rx-field" style={{ maxWidth: '140px' }}>
            <label>Refills</label>
            <input
              type="number" min="0"
              value={formData.refills}
              onChange={(e) => setFormData({ ...formData, refills: parseInt(e.target.value) || 0 })}
            />
          </div>

          {error && (
            <div style={{ padding: '10px 14px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', fontSize: '13px', color: '#dc2626' }}>
              {error}
            </div>
          )}
        </div>

        <div className="rx-modal-footer">
          <button className="rx-btn-cancel" onClick={onClose}>Cancel</button>
          <button className="rx-btn-submit" onClick={handleSubmit} disabled={loading}>
            {loading ? (isEdit ? 'Saving...' : 'Creating...') : (isEdit ? 'Save Changes' : 'Create Prescription')}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Main Component ────────────────────────────────────────────────────────
export const PrescriptionSection = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null); // null = new, object = edit
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    loadAll();
    // loadPrescriptions();
  }, []);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [rxRes, ptRes] = await Promise.all([
        prescriptionService.getByDoctor(user.id),
        patientService.getAll(),
      ]);
      setPrescriptions(rxRes.data.prescriptions);
      setPatients(ptRes.data);
    } catch (err) {
      console.error('Error loading prescriptions/patients:', err);
    } finally {
      setLoading(false);
    }
  };

  const openNew = () => { setEditTarget(null); setModalOpen(true); };
  const openEdit = (rx) => { setEditTarget(rx); setModalOpen(true); };
  const handleSaved = () => { setModalOpen(false); loadAll(); };

  return (
    <>
      <style>{STYLES}</style>

      <div className="rx-section">
        <button className="btn btn-back" onClick={() => navigate(-1)}>← Back</button>
        <div className="rx-card">
          <div className="rx-card-header">
            <div className="rx-card-title">
              <PillIcon />
              Prescriptions
              <span style={{
                padding: '2px 8px', background: '#dbeafe', color: '#1d4ed8',
                borderRadius: '20px', fontSize: '11px', fontWeight: 700
              }}>
                {prescriptions.length}
              </span>
            </div>
            <button className="rx-add-btn" onClick={openNew}>
              <PlusIcon /> New Prescription
            </button>
          </div>

          {loading ? (
            <div className="rx-empty">Loading prescriptions…</div>
          ) : prescriptions.length === 0 ? (
            <div className="rx-empty">No prescriptions yet. Click <strong>New Prescription</strong> to create one.</div>
          ) : (
            <table className="rx-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Diagnosis</th>
                  <th>Medications</th>
                  <th>Refills</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {prescriptions.map(rx => (
                  <tr key={rx._id}>
                    <td>
                      <div className="rx-patient-chip">
                        <div className="rx-avatar">{getInitials(rx.patient?.name || rx.patientName || '?')}</div>
                        {rx.patient?.name || rx.patientName || '—'}
                    </div>
                    </td>
                    <td style={{ maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {rx.diagnosis}
                    </td>
                    <td>
                      <div className="rx-drug-list">
                        {(rx.medications || []).map((m, i) => (
                            <span key={i} className="rx-drug-tag">
                                {m.drugName || m.drug?.name || '—'} {m.dosage ? `· ${m.dosage}` : ''}
                            </span>
                            ))}
                      </div>
                    </td>
                    <td>{rx.refills ?? 0}</td>
                    <td>
                      <span className={`rx-status ${rx.status || 'active'}`}>
                        {rx.status || 'active'}
                      </span>
                    </td>
                    <td>
                      <button className="rx-edit-btn" onClick={() => openEdit(rx)}>
                        <EditIcon /> Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {modalOpen && (
        <PrescriptionModal
          patients={patients}
          onClose={() => setModalOpen(false)}
          onSave={handleSaved}
          existing={editTarget}
        />
      )}
    </>
  );
};

export default PrescriptionSection;