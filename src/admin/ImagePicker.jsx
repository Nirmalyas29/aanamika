import React, { useRef, useState } from 'react';
import { MAX_DATA_URI_LENGTH, isDataImage } from '../../shared/image-data.js';
import { convertToWebP } from './imageConvert.js';
import { button, danger } from './ui.js';

/** Upload button next to an image field: converts the chosen picture to a small WebP. */
export default function ImagePicker({ value, onChange }) {
  const fileRef = useRef(null);
  const [state, setState] = useState({ busy: false, note: '', error: '' });

  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setState({ busy: true, note: '', error: '' });
    try {
      const { dataUri, bytes } = await convertToWebP(file);
      if (dataUri.length > MAX_DATA_URI_LENGTH) throw new Error('Picture is still too large after shrinking. Try a simpler one.');
      onChange(dataUri);
      setState({ busy: false, error: '', note: `Converted to WebP: ${Math.round(file.size / 1024)} KB → ${Math.round(bytes / 1024)} KB` });
    } catch (err) {
      setState({ busy: false, note: '', error: err.message });
    }
  };

  return (
    <div className="space-y-1">
      <div className="flex flex-wrap items-center gap-2">
        <input ref={fileRef} type="file" accept="image/*" onChange={pick} className="hidden" />
        <button type="button" disabled={state.busy} onClick={() => fileRef.current?.click()} className={button}>
          {state.busy ? 'Converting…' : 'Upload picture'}
        </button>
        {value && <button type="button" onClick={() => { onChange(''); setState({ busy: false, note: '', error: '' }); }} className={danger}>Remove</button>}
        {value && /^(https:\/\/|\/|data:image\/webp)/.test(value) && (
          <img src={value} alt="" className="h-12 w-12 object-cover rounded-lg border border-slate-200" />
        )}
      </div>
      {isDataImage(value) && !state.note && <p className="text-xs font-normal text-slate-500">Uploaded picture (WebP)</p>}
      {state.note && <p className="text-xs font-normal text-emerald-700">{state.note}</p>}
      {state.error && <p role="alert" className="text-xs font-bold text-rose-600">{state.error}</p>}
    </div>
  );
}
