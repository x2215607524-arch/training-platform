export type Draft = {
  id: string; name: string; audience: '门户' | '学员' | '教师' | '管理';
  status: '制作中' | '待评审' | '待接入'; description: string; version: string; updatedAt: string;
};
export type Archive = { id: string; name: string; reason: string; archivedAt: string; replacement: string; notes: string; previewPath?: string };
// 手动登记；预览组件同时在 DevRoutes 中显式注册，不根据任意字符串导入文件。
export const drafts: Draft[] = [{ id: 'learning-overview', name: '学习概览 · 卡片方案', audience: '学员', status: '待评审', description: '验证独立预览布局、学习进度卡片与课程入口，不接入业务数据。', version: 'v0.1', updatedAt: '2026-11-26' }];
export const archives: Archive[] = [];
