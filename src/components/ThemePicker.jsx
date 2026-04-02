import { THEME_LIST } from '../themes/presets'

export default function ThemePicker({ value, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {THEME_LIST.map((theme) => (
        <button
          key={theme.id}
          onClick={() => onChange(theme.id)}
          className="relative rounded-xl overflow-hidden border-2 transition-all duration-200 text-left"
          style={{
            borderColor: value === theme.id ? 'var(--cyan)' : 'var(--app-border)',
            boxShadow: value === theme.id ? '0 0 0 3px rgba(6,182,212,.2)' : 'none',
          }}
        >
          {/* Mini preview */}
          <div
            className="h-14 flex items-end p-2"
            style={{ background: theme.preview.bg }}
          >
            <div
              className="w-full h-1.5 rounded-full"
              style={{ background: theme.preview.accent }}
            />
          </div>
          {/* Label */}
          <div
            className="px-2 py-1.5 flex items-center justify-between"
            style={{ background: 'var(--app-surface)', borderTop: '1px solid var(--app-border-2)' }}
          >
            <span className="text-xs font-semibold truncate" style={{ fontFamily: 'Bricolage Grotesque', color: 'var(--ink-700)' }}>
              {theme.emoji} {theme.name.split(' / ')[0]}
            </span>
            {value === theme.id && (
              <span className="w-4 h-4 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0"
                style={{ background: 'var(--cyan)' }}>✓</span>
            )}
          </div>
        </button>
      ))}
    </div>
  )
}
