import { lazy, Suspense } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import DevLayout from './DevLayout';
import DraftList from './pages/DraftList';
import ArchiveList from './pages/ArchiveList';
import DesignLibrary from './pages/DesignLibrary';
const CloudDesignPreview=lazy(()=>import('./pages/CloudDesignPreview'));
const LearningOverview=lazy(()=>import('./drafts/LearningOverview'));
export default function DevRoutes(){return <Suspense fallback={<p role="status" className="p-8">正在加载开发页面…</p>}><Routes><Route path="preview/learning-overview" element={<LearningOverview/>}/><Route element={<DevLayout/>}><Route index element={<DraftList/>}/><Route path="archives" element={<ArchiveList/>}/><Route path="design" element={<DesignLibrary/>}/><Route path="cloud-design" element={<CloudDesignPreview/>}/><Route path="*" element={<div className="p-8">未找到开发页面。<Link to="/dev" className="text-primary">返回草稿箱</Link></div>}/></Route></Routes></Suspense>}
