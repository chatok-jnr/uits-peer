import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/* ─── tiny icon helpers (inline SVG, no dependency) ─────────────────── */
const Icon = ({ d, className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
)

const ICONS = {
  user:       'M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z',
  phone:      'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z',
  calendar:   'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5',
  gender:     'M12 21a9 9 0 100-18 9 9 0 000 18z M12 8v8m-4-4h8',
  academic:   'M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5',
  pencil:     'M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125',
  check:      'M4.5 12.75l6 6 9-13.5',
  xmark:      'M6 18L18 6M6 6l12 12',
  id:         'M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z',
}

/* ─── read-only info row ─────────────────────────────────────────────── */
function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 p-4 border border-ink-200 dark:border-white/10 rounded-xl bg-white dark:bg-dark-surface">
      <span className="mt-0.5 p-1.5 bg-brand-50 dark:bg-brandDark-dim text-brand-500 dark:text-brandDark rounded-md shrink-0">
        <Icon d={icon} />
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-ink-400 dark:text-text-muted font-medium uppercase tracking-wide mb-0.5">{label}</p>
        <p className="text-sm text-ink-800 dark:text-text-secondary font-medium truncate">{value || '—'}</p>
      </div>
    </div>
  )
}

/* ─── editable field row ─────────────────────────────────────────────── */
function EditableRow({ icon, label, name, value, type = 'text', options, onChange }) {
  return (
    <div className="flex items-start gap-3 p-4 border border-ink-200 dark:border-white/10 rounded-xl bg-white dark:bg-dark-surface">
      <span className="mt-0.5 p-1.5 bg-brand-50 dark:bg-brandDark-dim text-brand-500 dark:text-brandDark rounded-md shrink-0">
        <Icon d={icon} />
      </span>
      <div className="flex-1 min-w-0">
        <label className="text-xs text-ink-400 dark:text-text-muted font-medium uppercase tracking-wide mb-1 block">
          {label}
        </label>
        {options ? (
          <select
            name={name}
            value={value}
            onChange={onChange}
            className="w-full text-sm text-ink-800 dark:text-text-secondary bg-transparent border-0 p-0 focus:outline-none focus:ring-0 transition"
          >
            {options.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            className="w-full text-sm text-ink-800 dark:text-text-secondary bg-transparent border-0 p-0 focus:outline-none focus:ring-0 transition"
          />
        )}
      </div>
    </div>
  )
}

/* ─── section card wrapper ───────────────────────────────────────────── */
function Card({ title, children, className = '' }) {
  return (
    <div className={`bg-white dark:bg-dark-elevated border border-ink-200 dark:border-white/10 rounded-2xl p-6 ${className}`}>
      {title && (
        <h2 className="font-display text-base font-semibold text-ink-800 dark:text-text-primary mb-4 flex items-center gap-2">
          {title}
        </h2>
      )}
      {children}
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════════════
   Profile Page
   ════════════════════════════════════════════════════════════════════════ */
export default function Profile() {
  const { user, isAuth, updateUser, authReady } = useAuth()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft]     = useState({})
  const [saved, setSaved]     = useState(false)

  if (!authReady) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-sm text-ink-500 dark:text-text-secondary">
        Restoring session...
      </div>
    )
  }

  if (!isAuth) return <Navigate to="/" replace />

  /* ── helpers ─────────────────────────────────────────────────────── */
  const hasUits = user.uits &&
    (user.uits.department || user.uits.batch || user.uits.studentId)

  const handleEdit = () => {
    setDraft({
      dateOfBirth: user.dateOfBirth ?? '',
      phone:       user.phone       ?? '',
      gender:      user.gender      ?? 'Prefer not to say',
      department:  user.uits?.department ?? '',
      batch:       user.uits?.batch      ?? '',
      studentId:   user.uits?.studentId  ?? '',
    })
    setEditing(true)
    setSaved(false)
  }

  const handleChange = (e) =>
    setDraft((d) => ({ ...d, [e.target.name]: e.target.value }))

  const handleSave = () => {
    updateUser({
      dateOfBirth: draft.dateOfBirth,
      phone:       draft.phone,
      gender:      draft.gender,
      uits: {
        department: draft.department,
        batch:      draft.batch,
        studentId:  draft.studentId,
      },
    })
    setEditing(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleCancel = () => {
    setEditing(false)
    setDraft({})
  }

  const formatDOB = (raw) => {
    if (!raw) return null
    const d = new Date(raw)
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  }

  /* ── render ──────────────────────────────────────────────────────── */
  return (
    <div className="bg-ink-50 dark:bg-dark-base min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">

        {/* ── Profile header card ──────────────────────────────────── */}
        <Card>
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-white flex items-center justify-center text-2xl font-display font-bold select-none shrink-0 shadow-md">
              {user.avatar}
            </div>

            {/* Info */}
            <div className="text-center sm:text-left flex-1">
              <h1 className="font-display text-2xl text-ink-900 dark:text-text-primary capitalize">{user.name}</h1>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start mt-2">
                <span className="inline-block text-xs bg-brand-50 dark:bg-brandDark-dim text-brand-600 dark:text-brandDark font-semibold px-2.5 py-0.5 rounded-full border border-brand-100 dark:border-brandDark-border">
                  {user.role}
                </span>
                {saved && (
                  <span className="inline-flex items-center gap-1 text-xs bg-emerald-50 text-emerald-600 font-semibold px-2.5 py-0.5 rounded-full border border-emerald-100 animate-pulse">
                    <Icon d={ICONS.check} className="w-3 h-3" /> Saved
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 shrink-0">
              {editing ? (
                <>
                  <button
                    id="profile-save-btn"
                    onClick={handleSave}
                    className="flex items-center gap-1.5 px-4 py-2 text-sm bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors font-medium"
                  >
                    <Icon d={ICONS.check} className="w-4 h-4" /> Save
                  </button>
                  <button
                    id="profile-cancel-btn"
                    onClick={handleCancel}
                    className="flex items-center gap-1.5 px-4 py-2 text-sm border border-ink-200 dark:border-white/20 text-ink-600 dark:text-text-secondary rounded-lg hover:border-ink-300 dark:hover:border-white/35 hover:text-ink-800 dark:hover:text-text-primary transition-colors"
                  >
                    <Icon d={ICONS.xmark} className="w-4 h-4" /> Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    id="profile-edit-btn"
                    onClick={handleEdit}
                    className="flex items-center gap-1.5 px-4 py-2 text-sm bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors font-medium"
                  >
                    <Icon d={ICONS.pencil} className="w-4 h-4" /> Update Data
                  </button>
                </>
              )}
            </div>
          </div>
        </Card>

        {/* ── Social metrics (read-only) ───────────────────────────── */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total Posts', value: user.totalPosts },
            { label: 'Followers',   value: user.followers  },
            { label: 'Following',   value: user.following  },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="bg-white dark:bg-dark-surface border border-ink-200 dark:border-white/10 rounded-xl p-5 text-center hover:border-brand-200 dark:hover:border-brandDark-border hover:shadow-sm transition-all"
            >
              <p className="font-display text-2xl font-bold text-brand-600">{value ?? 0}</p>
              <p className="text-xs text-ink-500 dark:text-text-muted mt-1 font-medium">{label}</p>
            </div>
          ))}
        </div>

        {/* ── Personal Information ─────────────────────────────────── */}
        <Card title="Personal Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {editing ? (
              <>
                <EditableRow
                  icon={ICONS.calendar} label="Date of Birth"
                  name="dateOfBirth" type="date"
                  value={draft.dateOfBirth} onChange={handleChange}
                />
                <EditableRow
                  icon={ICONS.phone} label="Phone"
                  name="phone" type="tel"
                  value={draft.phone} onChange={handleChange}
                />
                <EditableRow
                  icon={ICONS.gender} label="Gender"
                  name="gender"
                  value={draft.gender} onChange={handleChange}
                  options={['Male', 'Female', 'Non-binary', 'Prefer not to say']}
                />
                <InfoRow icon={ICONS.user} label="Email" value={user.email} />
              </>
            ) : (
              <>
                <InfoRow icon={ICONS.calendar} label="Date of Birth" value={formatDOB(user.dateOfBirth)} />
                <InfoRow icon={ICONS.phone} label="Phone" value={user.phone} />
                <InfoRow icon={ICONS.gender} label="Gender" value={user.gender} />
                <InfoRow icon={ICONS.user} label="Email" value={user.email} />
              </>
            )}
          </div>
        </Card>

        {/* ── UITS Academic Details ────────────────────────────────── */}
        <Card title="UITS Academic Details">
          {editing ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <EditableRow
                icon={ICONS.academic} label="Department"
                name="department"
                value={draft.department} onChange={handleChange}
              />
              <EditableRow
                icon={ICONS.academic} label="Batch"
                name="batch" type="number"
                value={draft.batch} onChange={handleChange}
              />
              <EditableRow
                icon={ICONS.id} label="Student ID"
                name="studentId"
                value={draft.studentId} onChange={handleChange}
              />
            </div>
          ) : hasUits ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoRow icon={ICONS.academic} label="Department" value={user.uits.department} />
              <InfoRow icon={ICONS.academic} label="Batch" value={user.uits.batch ? `Batch ${user.uits.batch}` : null} />
              <InfoRow icon={ICONS.id} label="Student ID" value={user.uits.studentId} />
            </div>
          ) : (
            /* ── Placeholder when no UITS data ── */
            <div className="flex flex-col items-center justify-center py-8 text-center gap-3">
              <div className="w-14 h-14 rounded-full bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-400/20 flex items-center justify-center text-amber-400 dark:text-amber-300">
                <Icon d={ICONS.academic} className="w-7 h-7" />
              </div>
              <p className="text-sm text-ink-500 dark:text-text-secondary max-w-xs leading-relaxed">
                Please fill in your UITS academic details to complete your profile.
              </p>
              <button
                onClick={handleEdit}
                className="mt-1 px-4 py-2 text-sm bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors font-medium"
              >
                Add Academic Details
              </button>
            </div>
          )}
        </Card>

      </div>
    </div>
  )
}
