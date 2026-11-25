import { useState } from 'react';

type Row = { id: string; platform: string; projectId: string; domainId: string; extraParams?: string };
export default function CloudAccountImport({ existing, onClose, onImport }: { existing: string[]; onClose: () => void; onImport: (rows: Row[]) => void }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [filename, setFilename] = useState('');
  const [loading, setLoading] = useState(false);
  const template = () => {
    const url = URL.createObjectURL(new Blob(['\uFEFF云账号,平台,项目ID,domainID,额外参数\r\nexample-account,华为云,example-project,example-domain,\r\n'], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = '云账号导入模板.csv'; link.click(); URL.revokeObjectURL(url);
  };
  const read = async (file?: File) => {
    setRows([]); setErrors([]); setFilename(file?.name || '');
    if (!file) return;
    if (!/\.csv$/i.test(file.name) || file.size > 2 * 1024 * 1024) { setErrors(['请选择不超过 2 MB 的 UTF-8 CSV 文件']); return; }
    setLoading(true);
    try {
      const text = (await file.text()).replace(/^\uFEFF/, '');
      const data: string[][] = []; let row: string[] = [], cell = '', quoted = false;
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === '"') { if (quoted && text[i + 1] === '"') { cell += '"'; i++; } else quoted = !quoted; }
        else if (c === ',' && !quoted) { row.push(cell.trim()); cell = ''; }
        else if ((c === '\n' || c === '\r') && !quoted) { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell.trim()); if (row.some(Boolean)) data.push(row); row = []; cell = ''; }
        else cell += c;
      }
      if (quoted) throw new Error('CSV 引号未闭合，请检查文件格式');
      row.push(cell.trim()); if (row.some(Boolean)) data.push(row);
      if (data.shift()?.join(',') !== '云账号,平台,项目ID,domainID,额外参数') throw new Error('表头不匹配，请下载模板填写后重试');
      if (!data.length || data.length > 1000) throw new Error('每次请导入 1 至 1000 条账号');
      const issues: string[] = [], result: Row[] = [], seen = new Set(existing);
      data.forEach((r, i) => {
        const [id, platform, projectId, domainId, extraParams] = r;
        const reasons: string[] = [];
        if (r.length !== 5) reasons.push('应为 5 列');
        if (!id || id.length > 100) reasons.push('云账号必填且不超过 100 字符');
        if (!['华为云', '天翼云'].includes(platform)) reasons.push('平台仅支持华为云或天翼云');
        if (platform === '华为云' && (!projectId || !domainId)) reasons.push('华为云必须填写项目ID和domainID');
        if (projectId?.length > 200 || domainId?.length > 200) reasons.push('项目ID或domainID超过 200 字符');
        if (seen.has(id)) reasons.push('云账号与已有账号或文件内账号重复');
        seen.add(id);
        if (reasons.length) issues.push(`第 ${i + 2} 行：${reasons.join('；')}`);
        else result.push({ id, platform, projectId: platform === '华为云' ? projectId : '—', domainId: platform === '华为云' ? domainId : '—', extraParams });
      });
      setRows(result); setErrors(issues);
    } catch (e) { setErrors([e instanceof Error ? e.message : '文件读取失败，请重试']); }
    finally { setLoading(false); }
  };
  return <div className="fixed inset-0 z-[250] bg-black/45 flex items-center justify-center p-6"><section role="dialog" aria-modal="true" aria-labelledby="import-cloud-title" className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[85vh] flex flex-col">
    <header className="px-6 py-4 border-b flex justify-between"><h2 id="import-cloud-title" className="font-semibold">批量导入云账号</h2><button aria-label="关闭导入" onClick={onClose}>✕</button></header>
    <div className="p-6 space-y-4 overflow-auto"><p className="text-sm text-neutral-500">下载模板填写后上传 UTF-8 CSV，最多 1000 条、2 MB。华为云需填写项目ID和domainID；云账号不可重复。全部校验通过后统一导入。</p><button onClick={template} className="text-[#fa541c] text-sm">下载导入模板</button><label className="block border border-dashed rounded-lg p-5 text-sm">选择 CSV 文件<input aria-label="上传云账号CSV" type="file" accept=".csv,text/csv" className="block mt-3" onChange={e => void read(e.target.files?.[0])} /></label>
    {loading && <p role="status">正在解析文件…</p>}{filename && !loading && <p className="text-sm">{filename}：有效 {rows.length} 条，错误 {errors.length} 条</p>}
    {errors.length > 0 && <div role="alert" className="bg-red-50 text-red-600 p-3 text-sm space-y-1">{errors.map((e, i) => <p key={i}>{e}</p>)}<p>请修正后重新上传，本次尚未导入任何账号。</p></div>}
    {rows.length > 0 && <div className="overflow-auto"><table className="w-full text-sm text-left"><thead><tr>{['云账号', '平台', '项目ID', 'domainID'].map(h => <th key={h} className="p-2 bg-neutral-50">{h}</th>)}</tr></thead><tbody>{rows.slice(0, 20).map(r => <tr key={r.id}>{[r.id, r.platform, r.projectId, r.domainId].map((v, i) => <td key={i} className="p-2 border-b break-all">{v}</td>)}</tr>)}</tbody></table>{rows.length > 20 && <p className="text-xs text-neutral-400 mt-2">仅预览前 20 条，确认后导入全部有效账号。</p>}</div>}
    </div><footer className="border-t p-4 flex justify-end gap-3"><button onClick={onClose} className="border rounded px-4 py-2">取消</button><button disabled={loading || !rows.length || !!errors.length} onClick={() => onImport(rows)} className="bg-[#fa541c] text-white rounded px-4 py-2 disabled:opacity-40">确认导入{rows.length > 0 ? `（${rows.length} 条）` : ''}</button></footer>
  </section></div>;
}
