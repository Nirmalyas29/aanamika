import React from 'react';
import { LuArrowUp as Up, LuArrowDown as Down, LuTrash2 as Trash, LuPlus as Plus } from 'react-icons/lu';
import { blankItem } from '../../shared/content-schema.js';
import { button, danger, input } from './ui.js';
import ImagePicker from './ImagePicker.jsx';
import { isDataImage } from '../../shared/image-data.js';

const labelClass = 'block text-xs font-bold text-slate-700 space-y-1';

/** One input for one schema field. Lists render their own editor, which calls this for each sub-field. */
export function Field({ field, value, onChange }) {
  const id = `f-${field.key}`;
  let control;
  switch (field.type) {
    case 'textarea':
      control = <textarea id={id} rows={field.rows ?? 3} maxLength={field.max} value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={input} />;
      break;
    case 'lines':
      control = (
        <textarea
          id={id}
          rows={Math.max(3, (value ?? []).length + 1)}
          value={(value ?? []).join('\n')}
          onChange={(e) => onChange(e.target.value.split('\n'))}
          className={input}
        />
      );
      break;
    case 'int':
      control = (
        <input
          id={id}
          type="number"
          min={field.min}
          max={field.max}
          step={1}
          inputMode="numeric"
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))}
          className={input}
        />
      );
      break;
    case 'select':
      control = (
        <select id={id} value={value ?? field.options[0]} onChange={(e) => onChange(e.target.value)} className={`${input} ${field.optionLabels ? '' : 'capitalize'}`}>
          {field.options.map((o) => <option key={o} value={o}>{field.optionLabels?.[o] ?? o}</option>)}
        </select>
      );
      break;
    case 'list':
      return <ListField field={field} value={value ?? []} onChange={onChange} />;
    case 'bool':
      return (
        <label htmlFor={id} className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer py-1">
          <input id={id} type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="w-4 h-4 accent-slate-900" />
          <span>{field.label}</span>
          {field.help && <span className="font-normal text-slate-500">{field.help}</span>}
        </label>
      );
    default:
      control = (
        <input
          id={id}
          type="text"
          inputMode={field.type === 'digits' ? 'numeric' : undefined}
          maxLength={field.type === 'digits' ? undefined : field.max}
          placeholder={isDataImage(value) ? 'Uploaded picture' : field.placeholder}
          spellCheck={field.type === 'link' || field.type === 'image' ? false : undefined}
          value={isDataImage(value) ? '' : (value ?? '')}
          onChange={(e) => onChange(field.type === 'digits' ? e.target.value.replace(/\D/g, '').slice(0, 15) : e.target.value)}
          className={input}
        />
      );
  }
  return (
    <label htmlFor={id} className={labelClass}>
      <span>{field.label}{field.required && <span className="text-rose-600"> *</span>}</span>
      {control}
      {field.type === 'image' && <ImagePicker value={value} onChange={onChange} />}
      {field.help && <span className="block font-normal text-slate-500">{field.help}</span>}
    </label>
  );
}

function ListField({ field, value, onChange }) {
  const set = (index, key, next) => onChange(value.map((item, i) => (i === index ? { ...item, [key]: next } : item)));
  const move = (index, delta) => {
    const copy = [...value];
    const [item] = copy.splice(index, 1);
    copy.splice(index + delta, 0, item);
    onChange(copy);
  };
  const labelField = field.fields.find((sub) => sub.key === field.itemLabel);
  const title = (item, i) => {
    const raw = item[field.itemLabel];
    const shown = labelField?.optionLabels?.[raw] ?? raw;
    return String(shown ?? '').slice(0, 40) || `Entry ${i + 1}`;
  };

  return (
    <fieldset className="space-y-2">
      <legend className="text-xs font-bold text-slate-700">
        {field.label} <span className="font-normal text-slate-500">({value.length})</span>
      </legend>
      {value.length === 0 && <p className="text-xs text-slate-500">Nothing here yet.</p>}
      {value.map((item, i) => (
        <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-slate-800 truncate">{title(item, i)}</span>
            <div className="flex gap-1 shrink-0">
              <button type="button" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up" className={`${button} px-2 disabled:opacity-40`}><Up className="w-3.5 h-3.5" /></button>
              <button type="button" disabled={i === value.length - 1} onClick={() => move(i, 1)} aria-label="Move down" className={`${button} px-2 disabled:opacity-40`}><Down className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={() => onChange(value.filter((_, n) => n !== i))} aria-label="Remove" className={`${danger} px-2`}><Trash className="w-3.5 h-3.5" /></button>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {field.fields.map((sub) => (
              <div key={sub.key} className={sub.type === 'textarea' ? 'sm:col-span-2' : undefined}>
                <Field field={{ ...sub, key: `${field.key}-${i}-${sub.key}` }} value={item[sub.key]} onChange={(next) => set(i, sub.key, next)} />
              </div>
            ))}
          </div>
        </div>
      ))}
      <button
        type="button"
        disabled={value.length >= field.maxItems}
        onClick={() => onChange([...value, blankItem(field)])}
        className={`${button} inline-flex items-center gap-1.5 disabled:opacity-40`}
      >
        <Plus className="w-3.5 h-3.5" /> Add
      </button>
    </fieldset>
  );
}
