import { useRef, useState, type ChangeEvent } from 'react';
import { useAppTheme } from '@/stores/appearance-store';
import { useProfile } from '@/stores/profile-store';
import { useProfilePhoto } from '@/hooks/use-profile-photo';

async function resizePhoto(file: File) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('Choose a JPG, PNG, or WebP photo.');
  if (file.size > 10 * 1024 * 1024) throw new Error('Choose a photo smaller than 10 MB.');
  const url = URL.createObjectURL(file);
  try {
    const image = new window.Image();
    image.src = url;
    await image.decode();
    if (!image.naturalWidth || !image.naturalHeight) throw new Error('This image could not be opened.');
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Photo editing is unavailable in this browser.');
    const side = Math.min(image.naturalWidth, image.naturalHeight);
    context.fillStyle = '#FFFFFF';
    context.fillRect(0, 0, 512, 512);
    context.drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) * 0.25, side, side, 0, 0, 512, 512);
    return canvas.toDataURL('image/jpeg', 0.88);
  } finally { URL.revokeObjectURL(url); }
}

export function ProfilePhoto({ size = 84, controls = false }: { size?: number; controls?: boolean }) {
  const { colors } = useAppTheme();
  const { name } = useProfile();
  const { photo, savePhoto } = useProfilePhoto();
  const input = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function choose(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    if (!file) return;
    setBusy(true);
    setMessage('');
    try {
      const data = await resizePhoto(file);
      const persisted = savePhoto(data);
      setMessage(persisted ? 'Photo saved on this device.' : 'Photo changed for this visit. Browser storage is unavailable.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not open this photo. Try another image.');
    } finally { setBusy(false); }
  }
  const buttonStyle = { background: 'transparent', border: 0, color: colors.accentText, cursor: 'pointer', font: '600 12px system-ui', minHeight: 36, padding: '5px 0' };
  return <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, maxWidth: controls ? '100%' : 112 }}>
    <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" aria-label="Choose profile photo from device" style={{ display: 'none' }} onChange={event => { void choose(event); }} />
    <button type="button" aria-label="Change profile photo" disabled={busy} onClick={() => input.current?.click()} style={{ width: size, height: size, padding: 0, border: `2px solid ${colors.border}`, borderRadius: '50%', background: colors.pill, cursor: 'pointer', position: 'relative', flexShrink: 0 }}>
      {photo ? <img src={photo} alt={`${name}'s profile photo`} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : <span style={{ color: colors.accentText, font: '700 36px system-ui' }}>{name.slice(0, 1).toUpperCase()}</span>}
      <span aria-hidden="true" style={{ position: 'absolute', right: -1, bottom: 0, width: 25, height: 25, borderRadius: '50%', display: 'grid', placeItems: 'center', background: colors.accent, color: '#FFF', fontSize: 16, border: `2px solid ${colors.surface}` }}>{'\u270e'}</span>
    </button>
    <button type="button" disabled={busy} onClick={() => input.current?.click()} style={buttonStyle}>{busy ? 'Opening...' : 'Change photo'}</button>
    {controls && photo && <button type="button" disabled={busy} onClick={() => { const persisted = savePhoto(null); setMessage(persisted ? 'Photo removed from this browser.' : 'Photo removed for this visit. Browser storage is unavailable.'); }} style={buttonStyle}>Remove photo</button>}
    {message && <span role="status" style={{ color: colors.muted, font: '11px/1.5 system-ui', textAlign: 'center', maxWidth: controls ? 300 : 112 }}>{message}</span>}
    {controls && <span style={{ color: colors.muted, font: '11px/1.5 system-ui', textAlign: 'center' }}>JPG, PNG or WebP, up to 10 MB. Saved only in this browser; never uploaded.</span>}
  </div>;
}
