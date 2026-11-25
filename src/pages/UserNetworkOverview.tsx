import { useEffect, useState } from 'react';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';
import { ArrowRight, Network, Router, ShieldCheck, Cable, Search, CheckCircle2, BookOpen, FolderKanban, FileText } from 'lucide-react';

const paths = [
  { title: '网络基础', desc: '认识 OSI 模型、IP 地址与子网划分，建立网络通信的基础认知。', icon: Network, tags: '入门 · 网络原理' },
  { title: '交换与互联', desc: '掌握 VLAN、Trunk 与交换机配置，完成二层网络互联。', icon: Cable, tags: '进阶 · 二层网络' },
  { title: '路由与组网', desc: '配置静态路由与 OSPF，设计跨网段的通信路径。', icon: Router, tags: '进阶 · 三层网络' },
  { title: '安全与排障', desc: '通过访问控制和连通性诊断，提升网络安全与运维能力。', icon: ShieldCheck, tags: '实战 · 网络运维' },
];
const heroSlides = [
  { image: 'network-hero-orange-1.svg', title: '连接每一个节点', emphasis: '构建你的网络世界', desc: '从第一条链路到完整园区网络，在虚拟拓扑中理解通信原理，通过设备配置、路由验证与故障排查积累网络工程实践能力。', diagram: '从拓扑理解网络', core: '核心路由', branches: ['接入交换机 A', '接入交换机 B'], endpoints: ['终端 01', '终端 02', '终端 03', '终端 04'], caption: '认识设备角色，理解接入、交换与路由之间的关系' },
  { image: 'network-hero-orange-3.svg', title: '看清每一次通信', emphasis: '掌握网络排障方法', desc: '围绕端口状态、地址配置与路由路径逐步排查问题，通过观察、分析、验证与复盘，建立清晰的网络故障诊断思路。', diagram: '沿着通信路径排查', core: '连通性验证', branches: ['检查链路与端口', '检查地址与路由'], endpoints: ['发现现象', '定位原因', '修复配置', '验证恢复'], caption: '从故障现象出发，用可验证的步骤定位并解决问题' },
];
export default function UserNetworkOverview() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = heroSlides[slideIndex];
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setSlideIndex(index => (index + 1) % heroSlides.length), slideIndex === 0 ? 20000 : 6000);
    return () => window.clearInterval(timer);
  }, [paused, slideIndex]);

  return <div className="bg-[#f8fafc] min-h-full text-slate-900">
    <section aria-roledescription="轮播" aria-label="网络仿真实训主题" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }} className="relative overflow-hidden bg-gradient-to-br from-orange-50/70 via-white to-blue-50/70 border-b border-slate-200">
      <div key={`background-${slideIndex}`} className="absolute inset-0 animate-in fade-in duration-700" aria-hidden="true"><img src={`${import.meta.env.BASE_URL}images/${slide.image}`} alt="" className="w-full h-full object-cover object-center" /><div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/10 to-transparent" /></div>
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-20 lg:py-28 min-h-[540px] lg:min-h-[620px] flex flex-col justify-center text-slate-900">
        <div key={slideIndex} className="max-w-2xl animate-in fade-in duration-500"><span className="inline-flex items-center gap-2 text-sm font-medium tracking-wide text-[#fa541c] mb-7"><Network size={18} />网络仿真 · 实践连接未来</span><h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.2]">{slide.title}<br /><span className="text-[#fa541c]">{slide.emphasis}</span></h1><p className="text-base sm:text-lg text-slate-600 leading-8 mt-7 max-w-xl">{slide.desc}</p><div className="flex flex-wrap gap-4 mt-9"><Link to="/user/courses" className="brand-gradient-button text-white rounded-xl font-semibold px-6 py-3 flex items-center gap-2">开始学习<BookOpen size={17}/></Link><Link to="/user/projects" className="border border-orange-200 bg-white/80 text-[#fa541c] hover:bg-orange-50 rounded-xl px-6 py-3 flex items-center gap-2">进入项目实训<ArrowRight size={17}/></Link></div></div>
      </div>
    <div className="absolute bottom-5 inset-x-0 z-10 flex justify-center items-center gap-1" aria-label="轮播切换">
      {heroSlides.map((item, index) => <button key={item.title} aria-label={`切换到第 ${index + 1} 张：${item.title}`} aria-current={slideIndex === index ? 'true' : undefined} onClick={() => setSlideIndex(index)} className="p-2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400"><span className={`block h-2 rounded-full transition-all duration-300 ${slideIndex === index ? 'w-6 bg-[#fa541c]' : 'w-2 bg-orange-200 hover:bg-orange-300'}`} /></button>)}
    </div>
    </section>

    <section className="bg-white border-b border-slate-200 py-16"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><h2 className="text-2xl font-bold">网络工程学习路径</h2><p className="text-slate-500 mt-2 mb-8">由浅入深，把网络知识转化为可以验证的操作能力</p><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{paths.map(({title, desc, icon: Icon, tags}, i) => <Link to="/user/courses" key={title} className="group border border-slate-200 rounded-2xl p-6 hover:border-orange-200 hover:shadow-md transition-all"><div className="flex justify-between items-center"><Icon size={27} className="text-[#fa541c]"/><span className="text-slate-300 font-semibold">0{i+1}</span></div><h3 className="text-lg font-semibold mt-6">{title}</h3><p className="text-sm text-slate-500 leading-6 mt-3">{desc}</p><p className="text-xs text-slate-400 mt-5">{tags}</p></Link>)}</div></div></section>
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"><div className="flex justify-between items-center gap-4 mb-8"><div><h2 className="text-2xl font-bold">在真实任务中检验所学</h2><p className="text-slate-500 mt-2">从配置任务到综合排障，完成网络工程训练闭环</p></div><Link className="text-[#fa541c] text-sm shrink-0" to="/user/projects">全部项目 →</Link></div><div className="grid md:grid-cols-3 gap-6">{[{title:'VLAN 划分与跨网段通信',desc:'规划子网与 VLAN，配置交换链路并验证不同网段之间的通信。',icon:Cable}, {title:'企业园区网络组网',desc:'根据接入、汇聚与核心的层次规划网络，梳理设备与链路关系。',icon:FolderKanban}, {title:'网络故障定位与恢复',desc:'检查地址、端口和路由配置，记录故障现象与排查过程。',icon:Search}].map(({title,desc,icon:Icon})=><Link to="/user/projects" key={title} className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow"><div className="bg-gradient-to-br from-slate-50 to-blue-50 p-8"><Icon size={36} className="text-blue-500"/></div><div className="p-6"><h3 className="font-semibold text-lg">{title}</h3><p className="text-sm text-slate-500 leading-6 mt-3">{desc}</p><span className="inline-flex gap-2 items-center mt-5 text-sm text-[#fa541c]">查看实训项目<ArrowRight size={15}/></span></div></Link>)}</div></section>
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"><div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between"><div><div className="flex items-center gap-3"><FileText className="text-[#fa541c]"/><h2 className="text-2xl font-bold">准备好检验你的网络技能了吗？</h2></div><p className="text-slate-500 mt-4">完成知识学习与项目练习后，通过专项考试巩固配置与诊断能力。</p><div className="flex flex-wrap gap-4 mt-5 text-sm text-slate-500">{['网络基础', '交换与路由', '安全与故障排查'].map(label=><span key={label} className="flex items-center gap-1.5"><CheckCircle2 size={15} className="text-orange-500"/>{label}</span>)}</div></div><Link to="/user/exams" className="brand-gradient-button text-white rounded-xl px-6 py-3 whitespace-nowrap">查看网络仿真考试 →</Link></div></section>
    <section className="w-full bg-white py-16 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#fa541c] rounded-[24px] px-6 py-12 sm:p-12 text-center text-white relative overflow-hidden shadow-lg">
          <div aria-hidden="true" className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Cpath d='M16 11v10m-5-5h10' stroke='white' stroke-width='2'/%3E%3C/svg%3E")` }} />
          <div className="relative z-10 max-w-2xl mx-auto"><h2 className="text-3xl sm:text-4xl font-bold mb-4">开启你的网络仿真学习之旅</h2><p className="text-white/90 mb-8 leading-7">从网络基础到组网实战，在仿真环境中掌握设备配置、路由互联与故障排查技能</p><div className="flex flex-wrap justify-center gap-4"><Link to="/login/user" className="bg-white text-[#fa541c] font-bold px-8 py-3 rounded-lg shadow-md hover:bg-orange-50 transition-colors">立即注册</Link><Link to="/user/courses" className="border border-white text-white font-bold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors">了解更多</Link></div></div>
        </div>
      </div>
    </section>
    <Footer scene="network" />
  </div>;
}
