'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

type Lang = 'en' | 'zh';
type Panel = 'home' | 'test' | 'report' | 'story' | 'wall' | 'globe' | 'growth' | 'market' | 'account' | 'about' | 'pay';

const founderStory = `YONI
我早已没有回头路
为照顾你
我离开了
爱人
家人 朋友

燃尽了 时间 精力
独行
内耗
自我怀疑
但唯独接住了一切对你的质疑

这不只是意志力
这是我们与所有不确定性的较量

——致YONI

YONI是谁？
是品牌吗？ 平台吗？
不。
她 是你自己。

这个平台从不是工具
它只是让你看见
最有生命力的你`;

const T = {
  en: {
    home: 'Home', test: 'Test', report: 'Report', lab: 'Lab', wall: 'Wall', globe: 'Globe', growth: 'Growth', market: 'Board', account: 'Account', about: 'About', pay: 'Membership',
    title: 'YONI — who are you',
    intro: 'Have you ever really felt yourself? Do you know where many of your sudden emotional reactions and unconscious behaviors come from?',
    brandSub: 'YOU ARE NOT FIXED',
    startTest: 'Start Test',
    enterLab: 'Enter Lab',
    notAfraid: 'YONI does not avoid challenge',
    joined: 'Joined',
    saveResult: 'Result saved',
    wallPublic: 'Global Anonymous Public Wall',
    wallMemorial: 'AI Public Memorial Mode',
    loadScene: 'Load Scene',
    resetScene: 'Reset Scene',
    createReport: 'Generate Report',
    reset: 'Reset',
    protect: 'Protect',
    resist: 'Resist',
    freeze: 'Freeze',
    leave: 'Leave',
    focus: 'Detach',
    calm: 'Calm',
    member: '99 RMB for a new life script',
    storyInput: 'Have you ever really felt yourself? Do you know where many of your sudden emotional reactions and unconscious behaviors come from? Write your scene here...',
    terms:'Terms', privacy:'Privacy', disclaimer:'Disclaimer'
  },
  zh: {
    home: '首页', test: '测试', report: '报告', lab: '实验室', wall: '照片墙', globe: '地球', growth: '成长', market: '赚钱板', account: '账号', about: '关于', pay: '会员',
    title: 'YONI — who are you',
    intro: '你感受过自己吗？你知道自己很多突然的情绪举动（个人无意识）都来自过去的哪里吗？',
    brandSub: '你不被定义',
    startTest: '开始测试',
    enterLab: '进入实验室',
    notAfraid: 'YONI 不回避质疑',
    joined: '加入人数',
    saveResult: '结果已保存',
    wallPublic: '全球匿名公用照片墙',
    wallMemorial: 'AI 公益悼念模式',
    loadScene: '载入场景',
    resetScene: '重置剧情',
    createReport: '生成报告',
    reset: '重置',
    protect: '保护',
    resist: '反抗',
    freeze: '冻结',
    leave: '抽离',
    focus: '抽离',
    calm: '静心',
    member: '99元买一个新的人生剧本',
    storyInput: '你感受过自己吗？你知道自己很多突然的情绪举动（个人无意识）都来自过去的哪里吗？把你的经历写在这里……',
    terms:'用户协议', privacy:'隐私政策', disclaimer:'免责声明'
  }
};

const SCENARIOS = {
  relationship: { en:'Relationship', zh:'情感关系' },
  social: { en:'Social', zh:'人际关系' },
  intimacy: { en:'Intimacy', zh:'亲密关系' },
  collaboration: { en:'Collaboration', zh:'合作关系' },
  power: { en:'Power / Workplace', zh:'上下级关系' },
  project: { en:'Project', zh:'创业项目' },
};

const QUESTION_BANK: Record<string, {key:string; en:string; zh:string}[]> = {
  relationship: [
    { key:'N', en:'When the other person cools down, my inner order loosens too.', zh:'当对方开始降温，我的内在秩序也会跟着松掉。' },
    { key:'N', en:'Uncertainty in the relationship quickly affects my sleep, focus, or appetite.', zh:'关系一进入不确定区，我的睡眠、专注或食欲会先出问题。' },
    { key:'C', en:'My mind writes the worst script before reality is even clear.', zh:'现实还没明确前，我的大脑就会先写最坏剧本。' },
    { key:'C', en:'I often treat one cold moment as proof of total rejection.', zh:'我会把一次冷淡放大成彻底否定。' },
    { key:'I', en:'The other person’s response speed strongly affects my sense of worth.', zh:'对方回应的速度和态度会强烈影响我的价值感。' },
    { key:'I', en:'When I like someone, I can become dependent on being chosen.', zh:'一旦喜欢上一个人，我会依赖被选中来确认自己。' },
    { key:'S', en:'I often feel strong attraction to the same difficult relationship shape.', zh:'我总会被同一种难搞关系形状吸引。' },
    { key:'S', en:'Familiarity can feel like chemistry even when it hurts me.', zh:'哪怕伤人，只要熟悉，我也会误认成吸引力。' },
    { key:'G', en:'I tend to over-invest before the other person earns that level of access.', zh:'在对方还没给出相应投入前，我常常先过度交付。' },
    { key:'G', en:'I know how to pause, observe, and stop chasing when returns collapse.', zh:'当回报塌掉时，我知道如何暂停、观察并停止追逐。' },
    { key:'P', en:'In this relationship, I often feel I have less choice and less position.', zh:'在这段关系里，我常感到自己选择权更低、位置更低。' },
    { key:'P', en:'Outside realities such as distance, money, family, or timing limit this relationship.', zh:'距离、钱、家庭、时机等现实因素会限制这段关系。' }
  ],
  social: [
    { key:'N', en:'A single comment from others can stay in my system for too long.', zh:'别人的一句评价会在我系统里停留过久。' },
    { key:'N', en:'Social friction quickly drains my energy or mood.', zh:'社交摩擦会很快耗掉我的精力和情绪。' },
    { key:'C', en:'I often imagine what others think of me more than I check actual evidence.', zh:'我常常脑补别人怎么看我，而不是先核对事实。' },
    { key:'C', en:'One awkward interaction can become a total self-judgment in my head.', zh:'一次尴尬互动会在我脑中扩大成整体自我否定。' },
    { key:'I', en:'Being ignored or not chosen easily turns into a wound to my self-worth.', zh:'被忽视或不被选中时，我很容易把它变成价值创伤。' },
    { key:'I', en:'I sometimes need external confirmation to feel socially valid.', zh:'我有时需要外部确认才能感觉自己在人际中是成立的。' },
    { key:'S', en:'I repeatedly fall into pleasing, avoiding, or over-explaining roles.', zh:'我会反复掉进讨好、回避或过度解释的位置。' },
    { key:'S', en:'I keep replaying old social scripts even with different people.', zh:'即使换了人，我还是会重演旧的人际脚本。' },
    { key:'G', en:'I know when to step back instead of proving myself harder.', zh:'我知道什么时候该后撤，而不是更用力证明自己。' },
    { key:'G', en:'I can detect whether a connection is worth further social investment.', zh:'我能判断一段连接是否值得继续投入。' },
    { key:'P', en:'My position in groups changes with my resources, confidence, and boundaries.', zh:'我在人群中的位置会随着资源、状态和边界变化。' },
    { key:'P', en:'Group dynamics often reflect hidden power and access differences.', zh:'群体关系常常会显露出隐藏的权力和进入门槛差异。' }
  ],
  intimacy: [
    { key:'N', en:'Intense closeness can excite me and destabilize me at the same time.', zh:'高度亲密既会让我兴奋，也会让我失稳。' },
    { key:'N', en:'Loss of contact in intimate connection can trigger bodily panic fast.', zh:'亲密连接一中断，我的身体就会很快恐慌。' },
    { key:'C', en:'I can confuse sexual tension with structural safety.', zh:'我会把性张力误认成结构安全。' },
    { key:'C', en:'A deep emotional moment can make me imagine long-term certainty too early.', zh:'一次深刻的情绪时刻会让我过早脑补长期确定性。' },
    { key:'I', en:'I may use intimacy to repair deeper emptiness inside me.', zh:'我可能会拿亲密关系去修补更深的内在空洞。' },
    { key:'I', en:'I can tie being desired to being valuable.', zh:'我会把被渴望和有价值绑定在一起。' },
    { key:'S', en:'My attraction often follows familiar emotional danger.', zh:'我的吸引经常会沿着熟悉的情绪危险走。' },
    { key:'S', en:'Even when I know the pattern, I can still enter it again.', zh:'即使我知道这个模式，我也可能再次走进去。' },
    { key:'G', en:'I know how to slow down intimate escalation and observe consistency.', zh:'我知道如何放慢亲密升级速度并观察一致性。' },
    { key:'G', en:'I can stop when the emotional cost exceeds the real return.', zh:'当情绪成本大于真实回报时，我能停下来。' },
    { key:'P', en:'Intimacy changes power, access, and emotional leverage.', zh:'亲密会改变位置、进入权限与情绪杠杆。' },
    { key:'P', en:'Who has more choice in intimacy often shapes the whole structure.', zh:'亲密中谁更有选择权，常决定整体结构。' }
  ],
  collaboration: [
    { key:'N', en:'Instability in collaboration quickly tightens my whole system.', zh:'合作一不稳，我的整个系统就会先紧起来。' },
    { key:'N', en:'Working uncertainty can keep my body in a low-grade alarm state.', zh:'合作不确定性能让我长期处于低度警报状态。' },
    { key:'C', en:'I overestimate risk before I finish reading the real structure.', zh:'在还没看清结构前，我就会先放大风险。' },
    { key:'C', en:'I may confuse temporary friction with total failure of cooperation.', zh:'我可能把暂时摩擦误判成合作彻底失败。' },
    { key:'I', en:'Being needed in collaboration can become part of my identity.', zh:'在合作中被需要，可能会变成我身份感的一部分。' },
    { key:'I', en:'If my role becomes unclear, I can feel personally shaken.', zh:'当我的角色变模糊时，我会感到个人层面也被动摇。' },
    { key:'S', en:'I repeatedly end up doing more than my structure position deserves.', zh:'我会反复落到“多做少拿”的位置。' },
    { key:'S', en:'Old patterns make me accept unclear expectations too early.', zh:'旧模式会让我过早接受模糊要求。' },
    { key:'G', en:'I know when to negotiate, pause, or stop over-delivering.', zh:'我知道何时谈条件、何时暂停、何时停止过度交付。' },
    { key:'G', en:'I can observe whether the other side is truly investing or only consuming value.', zh:'我能观察对方是真投入还是只在消耗价值。' },
    { key:'P', en:'Resources, timing, and replacement value shape power in collaboration.', zh:'资源、时机和可替代性会共同决定合作中的位置。' },
    { key:'P', en:'I can tell when I have lost choice even before the collaboration ends.', zh:'合作还没结束前，我也能识别自己是否已经失去选择权。' }
  ],
  power: [
    { key:'N', en:'Changes in authority tone can trigger my nervous system fast.', zh:'权威语气一变，我的神经系统会立刻反应。' },
    { key:'N', en:'Pressure from superiors can spill into my body, sleep, or mood.', zh:'来自上级的压力会迅速溢出到我的身体、睡眠或情绪。' },
    { key:'C', en:'I often overread pauses, wording, and facial expressions from authority.', zh:'我会过度解读上级的停顿、措辞和表情。' },
    { key:'C', en:'One correction can become a total judgment in my head.', zh:'一次纠正会在我脑中扩大成整体否定。' },
    { key:'I', en:'Performance feedback can strongly affect my identity and worth.', zh:'绩效反馈会强烈影响我的身份感和价值感。' },
    { key:'I', en:'I may seek authority approval more than actual structural leverage.', zh:'我可能比起结构杠杆，更在意权威的认可。' },
    { key:'S', en:'I keep re-entering familiar low-position roles around power.', zh:'在权力关系里，我会反复进入熟悉的低位角色。' },
    { key:'S', en:'I can repeat appeasing or over-explaining with authority figures.', zh:'面对权威人物，我会重复讨好或过度解释。' },
    { key:'G', en:'I know how to keep boundaries without breaking necessary cooperation.', zh:'我知道如何在不破坏合作的前提下保持边界。' },
    { key:'G', en:'I can tell when a move helps my position versus when it only leaks value.', zh:'我能判断一个动作是在抬高位置，还是只是在漏价值。' },
    { key:'P', en:'Position, access, replacement value, and institutional power all matter here.', zh:'位置、进入权限、可替代性和制度权力都会影响这里的结构。' },
    { key:'P', en:'Real power is not just title; it includes timing, leverage, and fallback options.', zh:'真正的权力不只是头衔，还包括时机、杠杆和退路。' }
  ],
  project: [
    { key:'N', en:'Project volatility can shake my inner order too strongly.', zh:'项目一波动，我的内在秩序也会被过度摇晃。' },
    { key:'N', en:'Unclear outcomes can keep my system in ongoing tension.', zh:'结果不明会让我系统持续处于拉紧状态。' },
    { key:'C', en:'One bad signal can become total project doom in my head.', zh:'一个坏信号会在我脑中放大成整个项目不行。' },
    { key:'C', en:'I may build decisions on fear projections instead of real data.', zh:'我可能会用恐惧脑补而不是实际数据做决定。' },
    { key:'I', en:'Project outcome can merge with how I evaluate my own value.', zh:'项目结果会和我对自己的价值评估绑在一起。' },
    { key:'I', en:'If the project is failing, I can feel like I am failing as a person.', zh:'项目一失败，我可能会觉得是“我这个人失败了”。' },
    { key:'S', en:'I tend to repeat the same startup or execution mistakes.', zh:'我会重复相似的启动或执行错误。' },
    { key:'S', en:'Past project trauma can quietly shape current judgment.', zh:'过去的项目创伤会悄悄影响我现在的判断。' },
    { key:'G', en:'I know when to push, pause, pivot, or cut losses.', zh:'我知道什么时候推进、暂停、转向或止损。' },
    { key:'G', en:'I can separate emotional urgency from strategic necessity.', zh:'我能区分情绪上的着急和战略上的必要。' },
    { key:'P', en:'Capital, timing, network, and replacement options shape project position.', zh:'资金、时机、网络与替代方案会共同塑造项目位置。' },
    { key:'P', en:'A project can look visionary while still being structurally low-position.', zh:'一个项目看上去再有愿景，也可能在结构上处于低位。' }
  ]
};

const CITY_POINTS = [
  { id:'NY-101', name:'New York', lat:40.7128, lon:-74.0060, tz:'America/New_York', active:true },
  { id:'LD-204', name:'London', lat:51.5072, lon:-0.1276, tz:'Europe/London', active:true },
  { id:'PA-224', name:'Paris', lat:48.8566, lon:2.3522, tz:'Europe/Paris', active:true },
  { id:'TK-778', name:'Tokyo', lat:35.6762, lon:139.6503, tz:'Asia/Tokyo', active:true },
  { id:'SG-412', name:'Singapore', lat:1.3521, lon:103.8198, tz:'Asia/Singapore', active:true },
  { id:'SH-531', name:'Shanghai', lat:31.2304, lon:121.4737, tz:'Asia/Shanghai', active:true },
  { id:'DX-640', name:'Dubai', lat:25.2048, lon:55.2708, tz:'Asia/Dubai', active:true },
  { id:'CT-509', name:'Cape Town', lat:-33.9249, lon:18.4241, tz:'Africa/Johannesburg', active:true },
  { id:'SY-320', name:'Sydney', lat:-33.8688, lon:151.2093, tz:'Australia/Sydney', active:true },
  { id:'SP-188', name:'Sao Paulo', lat:-23.5505, lon:-46.6333, tz:'America/Sao_Paulo', active:true },
  { id:'KY-701', name:'Kyiv', lat:50.4501, lon:30.5234, tz:'Europe/Kyiv', active:false },
  { id:'GA-812', name:'Gaza', lat:31.5018, lon:34.4668, tz:'Asia/Gaza', active:false },
  { id:'KH-613', name:'Kharkiv', lat:49.9935, lon:36.2304, tz:'Europe/Kyiv', active:false },
];

const MARKET_ITEMS = [
  { title:'Partner Matching', tag:'Connect', text:'Match people who can collaborate, co-promote, agent, or mediate legally.' },
  { title:'Skill / Lead Exchange', tag:'Trade', text:'Post a need, offer a skill, or exchange attention, traffic, and conversion support.' },
  { title:'Lightweight Affiliate Board', tag:'Grow', text:'Users can legally promote, connect resources, and earn on introductions or deals.' }
];

function nowInTz(tz:string){
  try {
    return new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false,timeZone:tz}).format(new Date());
  } catch { return '--:--:--'; }
}

function buildReport(scores: Record<string, number>, scenario: string, lang: Lang) {
  const weakest = Object.entries(scores).sort((a,b)=>a[1]-b[1])[0]?.[0] || 'N';
  const tracks:any = {
    N: { en:'Stabilize Track', zh:'止血轨道' },
    C: { en:'Reframe Track', zh:'认知重构轨道' },
    I: { en:'Identity Track', zh:'价值修根轨道' },
    S: { en:'Script Track', zh:'脚本重写轨道' },
    G: { en:'Strategy Track', zh:'博弈升级轨道' },
    P: { en:'Position Track', zh:'位置校准轨道' }
  };
  const map:any = {
    N: {
      en:['The first thing collapsing is not the outside world. It is your inner system stability.','Your first task is to stop bleeding, reduce triggers, and restore rhythm.','Neural volatility is dragging judgment and behavior.'],
      zh:['当前最先崩的不是外部局势，而是你的系统稳定度。','你的第一任务是止血、降刺激、恢复节奏。','神经波动正在拖偏你的判断和行为。']
    },
    C: {
      en:['The first distortion is interpretation, not reality itself.','Your first task is to separate facts from projection.','Cognitive scripts are amplifying emotional cost.'],
      zh:['当前最先失真的是解释方式，不是现实本身。','你的第一任务是把事实和脑补拆开。','认知脚本正在放大情绪成本。']
    },
    I: {
      en:['The first instability is self-value structure.','Your first task is to stop outsourcing worth to the outside world.','Identity fragility is turning feedback into self-judgment.'],
      zh:['当前最先失稳的是自我价值结构。','你的第一任务是停止把价值感外包给外界。','身份脆弱正在把反馈变成自我审判。']
    },
    S: {
      en:['The first issue is repeated relational scripting.','Your first task is to identify the old pattern before acting again.','The past is entering the present as if it were fate.'],
      zh:['当前最先出问题的是关系脚本重演。','你的第一任务是在再次行动前识别旧模式。','过去正在以“命运”的形式潜入现在。']
    },
    G: {
      en:['The first issue is strategy, timing, and pacing.','Your first task is to stop leaking value before receiving verified return.','Structural game sense is weaker than emotional urgency.'],
      zh:['当前最先出问题的是策略、时机与节奏。','你的第一任务是停止在未验证回报前过早漏价值。','你的结构博弈感弱于情绪上的急迫。']
    },
    P: {
      en:['The first issue is structural position and real-world leverage.','Your first task is to scan resources, access, and fallback options.','Position is being constrained by reality factors and dependency.'],
      zh:['当前最先出问题的是结构位置和现实杠杆。','你的第一任务是重新扫描资源、入口和退路。','位置正在被现实条件和依赖关系压低。']
    }
  };
  const [summary, action, causal] = map[weakest][lang];
  return {
    weakest, currentTrack: tracks[weakest][lang], nextTrack: weakest === 'N' ? tracks['C'][lang] : weakest === 'C' ? tracks['I'][lang] : weakest === 'I' ? tracks['S'][lang] : weakest === 'S' ? tracks['G'][lang] : tracks['P'][lang],
    summary, action, causal, scores, scenario
  };
}

function inferTags(text:string){
  const rules = [
    { keys:['angry','rage','shout','attack','骂','吼','愤怒','暴躁'], tag:'Anger / 愤怒' },
    { keys:['money','benefit','resource','利益','利用','资源'], tag:'Interest / 利益' },
    { keys:['face','shame','面子','羞耻'], tag:'Face / 面子' },
    { keys:['authority','boss','parent','teacher','上级','父母','老师','权威'], tag:'Authority / 权威' },
    { keys:['control','must','压迫','控制'], tag:'Control / 控制' },
    { keys:['cold','ignore','leave','抽离','冷淡','失联'], tag:'Withdrawal / 抽离' },
  ];
  const low = text.toLowerCase();
  const tags = rules.filter(r=>r.keys.some(k=>low.includes(k.toLowerCase()))).map(r=>r.tag);
  return [...new Set(tags)].slice(0,4).length ? [...new Set(tags)].slice(0,4) : ['Authority / 权威','Control / 控制','Face / 面子'];
}

export default function Page() {
  const [lang, setLang] = useState<Lang>('en');
  const t = T[lang];
  const [panel, setPanel] = useState<Panel>('home');
  const [counter, setCounter] = useState(1000);
  const [focus, setFocus] = useState(false);
  const [scenario, setScenario] = useState<keyof typeof SCENARIOS>('relationship');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [report, setReport] = useState<any>(null);
  const [scene, setScene] = useState('');
  const [storyTags, setStoryTags] = useState<string[]>([]);
  const [storyAnim, setStoryAnim] = useState('');
  const [storyText, setStoryText] = useState('YONI stays with you. The final choice is still yours.');
  const [memorialMode, setMemorialMode] = useState(false);
  const [photos, setPhotos] = useState<any[]>([]);
  const [blessings, setBlessings] = useState<any[]>([]);
  const [selectedCity, setSelectedCity] = useState(CITY_POINTS[0].id);
  const [blessMsg, setBlessMsg] = useState('');
  const [growthArchive, setGrowthArchive] = useState<any[]>([]);
  const [searchWall, setSearchWall] = useState('');
  const [wallDate, setWallDate] = useState('');
  const globeRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    document.body.classList.toggle('focused', focus);
  }, [focus]);

  useEffect(() => {
    const id = setInterval(() => setCounter(v => v + Math.floor(Math.random() * 9) + 1), 1200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('yoni_state_v1');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setLang(parsed.lang || 'en');
        setReport(parsed.report || null);
        setGrowthArchive(parsed.growthArchive || []);
        setBlessings(parsed.blessings || []);
        setPhotos(parsed.photos || []);
        setMemorialMode(parsed.memorialMode || false);
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('yoni_state_v1', JSON.stringify({
      lang, report, growthArchive, blessings, photos, memorialMode
    }));
  }, [lang, report, growthArchive, blessings, photos, memorialMode]);

  useEffect(() => {
    // seed wall
    if (!photos.length) {
      const seeded = Array.from({length: 21}).map((_,i)=>({
        id: `seed-${i+1}`,
        url: `https://picsum.photos/seed/yoni${i+1}/500/500`,
        date: '2026-03-19',
        coord: `W-${100+i}`,
        memorial: false,
        text: ''
      }));
      setPhotos(seeded);
    }
  }, [photos.length]);

  useEffect(() => {
    const canvas = globeRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf = 0;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);
    };
    resize();
    let rot = 0;

    const project = (lat:number, lon:number, radius:number, cx:number, cy:number) => {
      const lonRad = (lon + rot) * Math.PI / 180;
      const latRad = lat * Math.PI / 180;
      const x = radius * Math.cos(latRad) * Math.sin(lonRad);
      const y = radius * Math.sin(latRad);
      const z = radius * Math.cos(latRad) * Math.cos(lonRad);
      const visible = z > -18;
      return { x: cx + x, y: cy - y, z, visible };
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0,0,w,h);

      // stars
      for (let i=0;i<50;i++){
        const x = (i*173)%w;
        const y = (i*97)%h;
        ctx.fillStyle = 'rgba(255,255,255,.16)';
        ctx.beginPath();
        ctx.arc(x,y,(i%3)+0.5,0,Math.PI*2);
        ctx.fill();
      }

      const cx = w/2;
      const cy = h/2 - 18;
      const radius = Math.min(w,h) * 0.24;

      const grad = ctx.createRadialGradient(cx-radius*0.35, cy-radius*0.42, 8, cx, cy, radius);
      grad.addColorStop(0, '#8bb8ff');
      grad.addColorStop(.55, '#5d82d1');
      grad.addColorStop(1, '#233e73');
      ctx.beginPath();
      ctx.fillStyle = grad;
      ctx.arc(cx, cy, radius, 0, Math.PI*2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255,255,255,.10)';
      ctx.lineWidth = 1;
      for(let i=-3;i<=3;i++){
        ctx.beginPath();
        ctx.ellipse(cx, cy, radius, radius*(0.22 + Math.abs(i)*0.09), 0, 0, Math.PI*2);
        ctx.stroke();
      }
      for(let i=-3;i<=3;i++){
        ctx.beginPath();
        ctx.ellipse(cx + Math.sin((rot/16)+i)*10, cy, radius*(0.2 + Math.abs(i)*0.1), radius, Math.PI/2, 0, Math.PI*2);
        ctx.stroke();
      }

      // conflict zones shaded
      CITY_POINTS.filter(c=>!c.active).forEach(c=>{
        const p = project(c.lat, c.lon, radius, cx, cy);
        if (!p.visible) return;
        ctx.beginPath();
        ctx.fillStyle = 'rgba(90,90,90,.30)';
        ctx.arc(p.x, p.y, 18, 0, Math.PI*2);
        ctx.fill();
      });

      CITY_POINTS.forEach(c=>{
        const p = project(c.lat, c.lon, radius, cx, cy);
        if (!p.visible) return;
        const cityBless = blessings.filter(b=>b.cityId===c.id).length;
        ctx.beginPath();
        ctx.fillStyle = c.active ? 'rgba(255,244,178,.95)' : 'rgba(255,205,120,.92)';
        ctx.arc(p.x, p.y, cityBless ? 3.8 : 2.5, 0, Math.PI*2);
        ctx.fill();
        if (cityBless) {
          ctx.beginPath();
          ctx.strokeStyle = c.active ? 'rgba(255,244,178,.28)' : 'rgba(255,205,120,.22)';
          ctx.arc(p.x, p.y, 8 + Math.sin(rot/10)*2 + Math.min(cityBless,6), 0, Math.PI*2);
          ctx.stroke();
        }
      });

      rot += 0.45;
      raf = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [blessings, panel]);

  useEffect(() => {
    const onContext = (e: MouseEvent) => e.preventDefault();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'F12') e.preventDefault();
      if ((e.ctrlKey || e.metaKey) && ['u','s','c','x','a','p'].includes(e.key.toLowerCase())) e.preventDefault();
    };
    document.addEventListener('contextmenu', onContext);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('contextmenu', onContext);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const currentQuestions = useMemo(() => QUESTION_BANK[scenario], [scenario]);

  const filteredWall = useMemo(() => {
    return photos.filter(p => {
      const byCoord = !searchWall || `${p.coord}`.toLowerCase().includes(searchWall.toLowerCase());
      const byDate = !wallDate || p.date === wallDate;
      const byMode = memorialMode ? p.memorial === true : p.memorial !== true;
      return byCoord && byDate && byMode;
    });
  }, [photos, searchWall, wallDate, memorialMode]);

  const selectedCityData = CITY_POINTS.find(c=>c.id===selectedCity) || CITY_POINTS[0];

  function setAnswer(key:string, value:number) {
    setAnswers(prev => ({ ...prev, [key]: value }));
  }

  function generateReport() {
    const grouped: Record<string, number[]> = { N:[], C:[], I:[], S:[], G:[], P:[] };
    currentQuestions.forEach(q => grouped[q.key].push(answers[q.en] || answers[q.zh] || 3));
    const scores: Record<string, number> = {};
    Object.keys(grouped).forEach(k => {
      const arr = grouped[k];
      scores[k] = Math.round((arr.reduce((a,b)=>a+b,0) / arr.length) * 20);
    });
    const built = buildReport(scores, scenario, lang);
    setReport(built);

    const weakest = built.weakest;
    const archiveItem = {
      id: Date.now(),
      time: new Date().toISOString(),
      weakest,
      note: weakest === 'G'
        ? (lang === 'en' ? 'Your G variable is waking up when you stop over-giving and start observing structure.' : '当你停止过度交付、开始观察结构时，你的 G 变量正在觉醒。')
        : weakest === 'N'
        ? (lang === 'en' ? 'Your system needs stabilization before strategy.' : '你的系统需要先稳定，再谈策略。')
        : weakest === 'S'
        ? (lang === 'en' ? 'The same script is trying to enter again.' : '旧脚本正在试图再次进入。')
        : (lang === 'en' ? 'A new layer of growth has been recorded.' : '一层新的成长已被记录。')
    };
    setGrowthArchive(prev => [archiveItem, ...prev].slice(0, 24));
    setPanel('report');
  }

  function loadScene() {
    if (!scene.trim()) return;
    const tags = inferTags(scene);
    setStoryTags(tags);
    setStoryAnim('');
    setStoryText(
      lang === 'en'
      ? `Scene loaded. The other side may be driven by ${tags.join(' / ')}. YONI stays with you. Your choice is still yours.`
      : `场景已载入。对方此刻可能被 ${tags.join(' / ')} 驱动。YONI 会陪你进去，但选择仍然是你的。`
    );
  }

  function applyChoice(type:string){
    const map:any = {
      protect: {
        anim:'animProtect',
        en:'Protection is not weakness. It is how you take control back first. NCRISG reads this as a move from being flooded to being positioned.',
        zh:'保护不是软弱，而是先拿回主导权。NCRISG 会把这一步识别为：从被淹没，转向重新占位。'
      },
      resist: {
        anim:'animFight',
        en:'This is not reckless attack. It is the visible return of boundary and game sense.',
        zh:'这不是失控攻击，而是边界感与博弈感重新显形。'
      },
      freeze: {
        anim:'animFreeze',
        en:'The old script takes over. Fear expands. This is not failure. It is data.',
        zh:'旧脚本接管，恐惧扩大。这不是失败，这是数据。'
      },
      leave: {
        anim:'animLeave',
        en:'You are not abandoning yourself. You are exiting pressure to regain choice.',
        zh:'你不是放弃自己，而是在退出高压，以重新拿回选择权。'
      }
    };
    setStoryAnim(map[type].anim);
    setStoryText(lang === 'en' ? map[type].en : map[type].zh);
    const archiveItem = {
      id: Date.now(),
      time: new Date().toISOString(),
      action: type,
      note: lang === 'en'
        ? `Last scene choice: ${type}. Growth archive updated.`
        : `最近一次情景选择：${type}。成长存档已更新。`
    };
    setGrowthArchive(prev => [archiveItem, ...prev].slice(0, 24));
  }

  function toggleMemorial() {
    setMemorialMode(v => !v);
  }

  function addWallImage() {
    if (memorialMode) return;
    const id = Date.now();
    setPhotos(prev => [{
      id,
      url: `https://picsum.photos/seed/yoni-user-${id}/500/500`,
      date: new Date().toISOString().slice(0,10),
      coord: `W-${Math.floor(Math.random()*899)+100}`,
      memorial: false,
      text: ''
    }, ...prev]);
  }

  function addBlessing() {
    if (!selectedCityData) return;
    const item = {
      id: Date.now(),
      cityId: selectedCityData.id,
      city: selectedCityData.name,
      message: blessMsg || (lang === 'en' ? 'Blessing sent.' : '已送出祈福。'),
      time: new Date().toISOString()
    };
    setBlessings(prev => [item, ...prev].slice(0, 80));
    setBlessMsg('');
  }

  return (
    <div className="container">
      <div className="watermark">YONI · creator protected</div>

      <div className="focusDock">
        <button className="focusBtn" onClick={() => setFocus(v => !v)}>{t.focus}</button>
        <button className="focusBtn" onClick={() => setPanel('home')}>{t.calm}</button>
      </div>

      <div className="topbar">
        <div className="brand">
          <div className="brandIcon">Y</div>
          <div>
            <div className="brandTitle">YONI</div>
            <div className="brandSub">{t.brandSub}</div>
          </div>
        </div>

        <div className="nav">
          <button className="tinyBtn" onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}>{lang === 'en' ? '中文' : 'EN'}</button>
          <button className={`navBtn ${panel==='home'?'active':''}`} onClick={()=>setPanel('home')}>{t.home}</button>
          <button className={`navBtn ${panel==='test'?'active':''}`} onClick={()=>setPanel('test')}>{t.test}</button>
          <button className={`navBtn ${panel==='report'?'active':''}`} onClick={()=>setPanel('report')}>{t.report}</button>
          <button className={`navBtn ${panel==='story'?'active':''}`} onClick={()=>setPanel('story')}>{t.lab}</button>
          <button className={`navBtn ${panel==='wall'?'active':''}`} onClick={()=>setPanel('wall')}>{t.wall}</button>
          <button className={`navBtn ${panel==='globe'?'active':''}`} onClick={()=>setPanel('globe')}>{t.globe}</button>
          <button className={`navBtn ${panel==='growth'?'active':''}`} onClick={()=>setPanel('growth')}>{t.growth}</button>
          <button className={`navBtn ${panel==='market'?'active':''}`} onClick={()=>setPanel('market')}>{t.market}</button>
          <button className={`navBtn ${panel==='account'?'active':''}`} onClick={()=>setPanel('account')}>{t.account}</button>
          <button className={`navBtn ${panel==='about'?'active':''}`} onClick={()=>setPanel('about')}>{t.about}</button>
          <button className={`navBtn ${panel==='pay'?'active':''}`} onClick={()=>setPanel('pay')}>{t.pay}</button>
        </div>
      </div>

      <section className={`panel ${panel==='home'?'active':''}`}>
        <div className="hero">
          <div className="heroGrid">
            <div>
              <div className="tag">YONI · {lang === 'en' ? 'You are not fixed. You are in motion.' : '你不被定义，你在移动。'}</div>
              <h1>{t.title}</h1>
              <div className="sub">{t.intro}</div>

              <div className="notice" style={{marginTop:18}}>
                <strong style={{color:'var(--text-2)'}}>YONI</strong><br />
                {lang === 'en'
                  ? 'YONI is not here to define you. It identifies structure, reveals pressure, and moves you forward.'
                  : 'YONI 不是来定义你的。它识别结构、显露压力，并推动你继续向前。'}
              </div>

              <div className="btnRow" style={{marginTop:16}}>
                <button className="btn primary" onClick={()=>setPanel('test')}>{t.startTest}</button>
                <button className="btn ghost" onClick={()=>setPanel('story')}>{t.enterLab}</button>
              </div>
            </div>

            <div className="card soft">
              <div className="quote">{lang === 'en' ? '“A result is not a sentence. It is an entry point.”' : '“结果不是判决书，而是入口。”'}</div>
              <div className="divider" />
              <div className="grid3">
                <div className="kpiItem"><strong>6</strong><span className="small">N C I S G P</span></div>
                <div className="kpiItem"><strong>72+</strong><span className="small">{lang==='en'?'Core test items':'核心测试题'}</span></div>
                <div className="kpiItem"><strong>{counter.toLocaleString('en-US')}</strong><span className="small">{t.joined}</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid2 publicPanels">
          <div className="card">
            <h2>{t.joined}</h2>
            <div className="small">{lang==='en' ? 'Count starts from 1000 and keeps rising.' : '人数从 1000 开始，并持续滚动增加。'}</div>
            <div className="divider" />
            <div className="counter">{counter.toLocaleString('en-US')}+</div>
          </div>

          <div className="card">
            <h2>{t.notAfraid}</h2>
            <div className="small">
              {lang==='en'
                ? 'YONI does not avoid challenge. It does not rush to self-defense. A mature system allows doubt, keeps neutrality, and still holds structure.'
                : 'YONI 不回避质疑，不急于自证。真正成熟的系统允许怀疑、保持中立，同时仍然保有结构。'}
            </div>
            <div className="divider" />
            <div className="small">
              {lang==='en'
                ? 'No politics. No hatred. No exploitation. Personal growth, model testing, global blessing, and free expression only.'
                : '不涉政、不煽动、不仇恨、不利用恐惧。只做个人成长、模型测试、全球祈福与自由表达。'}
            </div>
          </div>
        </div>

        <div className="card hideInFocus">
          <h2>{lang==='en' ? 'What Happens Next' : '你会经历什么'}</h2>
          <div className="grid4">
            <div className="kpiItem"><strong>1</strong><span className="small">{lang==='en' ? 'Classify' : '分类'}</span></div>
            <div className="kpiItem"><strong>2</strong><span className="small">{lang==='en' ? 'Test' : '测试'}</span></div>
            <div className="kpiItem"><strong>3</strong><span className="small">{lang==='en' ? 'Report' : '报告'}</span></div>
            <div className="kpiItem"><strong>4</strong><span className="small">{lang==='en' ? 'Train / Archive' : '训练 / 存档'}</span></div>
          </div>
        </div>

        <div className="card hideInFocus">
          <h2>{lang==='en' ? 'Brand Story' : '品牌故事'}</h2>
          <div className="storyline">{founderStory}</div>
        </div>
      </section>

      <section className={`panel ${panel==='test'?'active':''}`}>
        <div className="card">
          <h2>{lang==='en' ? 'NCRISG Variable Test' : 'NCRISG 变量测试'}</h2>
          <div className="small">{lang==='en' ? 'Expanded variable question bank by scenario. Saveable and replayable.' : '按场景扩充后的变量题库，可保存，可回看。'}</div>
          <div className="divider" />
          <div className="scenarioRow">
            {Object.entries(SCENARIOS).map(([key,val])=>(
              <button key={key} className={`scenarioBtn ${scenario===key?'active':''}`} onClick={()=>setScenario(key as any)}>
                {lang==='en' ? val.en : val.zh}
              </button>
            ))}
          </div>

          <div className="questionList">
            {currentQuestions.map((q, idx)=>(
              <div key={idx} className="questionCard">
                <div className="qcn">Q{idx+1} · {q.key} {lang==='en' ? q.en : q.zh}</div>
                <div className="qen">{lang==='en' ? q.zh : q.en}</div>
                <div className="scoreRow">
                  {[1,2,3,4,5].map(v=>(
                    <button
                      key={v}
                      className={`scoreBtn ${(answers[q.en] || answers[q.zh])===v ? 'active' : ''}`}
                      onClick={()=>setAnswer(lang==='en' ? q.en : q.zh, v)}
                    >{v}</button>
                  ))}
                </div>
                <div className="hrBlue" />
              </div>
            ))}
          </div>

          <div className="btnRow" style={{marginTop:16}}>
            <button className="btn primary" onClick={generateReport}>{t.createReport}</button>
            <button className="btn" onClick={()=>{ setAnswers({}); setReport(null); }}>{t.reset}</button>
            <button className="btn ghost" onClick={()=>setPanel('report')}>{lang==='en' ? 'Open Report' : '查看报告'}</button>
          </div>
        </div>
      </section>

      <section className={`panel ${panel==='report'?'active':''}`}>
        <div className="grid2">
          <div className="reportBox">
            <h2>{lang==='en' ? 'Current Portrait' : '当前结构画像'}</h2>
            <div className="small">
              {report
                ? `${lang==='en' ? 'Scenario' : '分类'}: ${SCENARIOS[report.scenario as keyof typeof SCENARIOS]?.[lang]}`
                : (lang==='en' ? 'Complete the test first.' : '请先完成测试。')}
            </div>
            <div className="divider" />
            {report ? (
              <>
                {Object.entries(report.scores).map(([k,v]: any)=>(
                  <div key={k} style={{marginBottom:12}}>
                    <div><strong>{k}</strong> {v}</div>
                    <div className="bar">
                      <div className={`fill ${Number(v)<50?'alert':Number(v)>75?'good':''}`} style={{width:`${v}%`}} />
                    </div>
                  </div>
                ))}
              </>
            ) : <div className="small">{lang==='en' ? 'No report yet.' : '暂无报告。'}</div>}
          </div>

          <div className="reportBox">
            <h2>{lang==='en' ? 'Current Track' : '当前轨道'}</h2>
            {report ? (
              <div className="small">
                <p><strong>{report.currentTrack}</strong></p>
                <p>{lang==='en' ? 'Next Track:' : '下一轨道：'} {report.nextTrack}</p>
                <p>{report.summary}</p>
              </div>
            ) : <div className="small">{lang==='en' ? 'Track appears after report generation.' : '生成报告后显示轨道。'}</div>}
          </div>
        </div>

        <div className="grid2" style={{marginTop:16}}>
          <div className="reportBox">
            <h2>{lang==='en' ? 'Auto Report' : '自动生成报告'}</h2>
            <div className="small">{report ? report.summary : (lang==='en' ? 'Report will appear here.' : '报告会显示在这里。')}</div>
          </div>
          <div className="reportBox">
            <h2>{lang==='en' ? 'Causal Chain' : '因果链推导'}</h2>
            <div className="small">{report ? report.causal : (lang==='en' ? 'Causal chain will appear here.' : '因果链将显示在这里。')}</div>
          </div>
        </div>

        <div className="grid2" style={{marginTop:16}}>
          <div className="reportBox">
            <h2>{lang==='en' ? 'Intervention' : '干预方案'}</h2>
            <div className="small">{report ? report.action : (lang==='en' ? 'Intervention will appear here.' : '干预方案将显示在这里。')}</div>
          </div>
          <div className="reportBox">
            <h2>{lang==='en' ? 'Theory Support' : '理论辅助'}</h2>
            <div className="small">
              {lang==='en'
                ? 'Auxiliary layers can borrow psychology, behavioral science, and philosophy, but NCRISG remains the absolute core.'
                : '心理学、行为学、哲学只作为辅助说明层；NCRISG 永远是绝对核心。'}
            </div>
          </div>
        </div>
      </section>

      <section className={`panel ${panel==='story'?'active':''}`}>
        <div className="storyGrid">
          <div className="card">
            <h2>{lang==='en' ? 'YONI Laboratory Mode' : 'YONI 实验室模式'}</h2>
            <div className="small">
              {lang==='en'
                ? 'No comfort slogans. No soft blur. Your experience is converted into a stick-figure NCRISG experiment so you can leave the victim lens and enter the observer lens.'
                : '不鸡汤，不安慰，不模糊。你的经历会被转化为火柴人 NCRISG 实验对象，让你从受害者视角切换到系统观察者视角。'}
            </div>
            <div className="divider" />
            <textarea className="textarea" value={scene} onChange={e=>setScene(e.target.value)} placeholder={t.storyInput} />

            <div className="btnRow" style={{marginTop:16}}>
              <button className="btn primary" onClick={loadScene}>{t.loadScene}</button>
              <button className="btn" onClick={() => { setScene(''); setStoryTags([]); setStoryAnim(''); setStoryText(lang==='en' ? 'YONI stays with you. The final choice is still yours.' : 'YONI 会陪你进去，但最终选择仍然是你的。'); }}>{t.resetScene}</button>
            </div>

            <div className="divider" />
            <h3>{lang==='en' ? 'Opponent State Tags' : '对方状态标签'}</h3>
            <div className="statusTags">
              {storyTags.length ? storyTags.map(tag => <span key={tag} className="statusTag">{tag}</span>) : <span className="statusTag">{lang==='en' ? 'Waiting for input' : '等待输入场景'}</span>}
            </div>

            <div className="divider" />
            <h3>{lang==='en' ? 'Your Choices' : '你的选择'}</h3>
            <div className="choiceGrid">
              <button className="choiceBtn" onClick={()=>applyChoice('protect')}>
                <strong>{t.protect}</strong>
                <span>{lang==='en' ? 'Stabilize first and stop direct piercing of your system.' : '先稳住自己，别让对方继续直接刺穿你的系统。'}</span>
              </button>
              <button className="choiceBtn" onClick={()=>applyChoice('resist')}>
                <strong>{t.resist}</strong>
                <span>{lang==='en' ? 'Make boundary visible instead of retreating automatically.' : '不再自动退让，让边界显形。'}</span>
              </button>
              <button className="choiceBtn" onClick={()=>applyChoice('freeze')}>
                <strong>{t.freeze}</strong>
                <span>{lang==='en' ? 'Observe how the old script expands fear.' : '观察旧脚本如何放大恐惧。'}</span>
              </button>
              <button className="choiceBtn" onClick={()=>applyChoice('leave')}>
                <strong>{t.leave}</strong>
                <span>{lang==='en' ? 'Exit pressure first, then decide.' : '先退出高压，再决定。'}</span>
              </button>
            </div>
          </div>

          <div className="card">
            <h2>{lang==='en' ? 'Scene Replay' : '情景再现'}</h2>
            <div className="small">
              {lang==='en'
                ? 'Data feedback + pose mapping + visible fear / protection / movement.'
                : '数据反馈 + 姿态映射 + 恐惧/保护/移动的可视化。'}
            </div>
            <div className="divider" />
            <div className="stageShell">
              <div className={`stage ${storyAnim}`}>
                <div className="fearCloud" />
                <div className="shield" />
                <div className="floatLabels">
                  {storyTags.map(tag => <div key={tag} className="floatPill">{tag}</div>)}
                </div>

                <div className="figure yoni">
                  <div className="head" />
                  <div className="bodyStick" />
                  <div className="arm left" />
                  <div className="arm right" />
                  <div className="leg left" />
                  <div className="leg right" />
                  <div className="figureName">YONI</div>
                </div>

                <div className="figure other">
                  <div className="head" />
                  <div className="bodyStick" />
                  <div className="arm left" />
                  <div className="arm right" />
                  <div className="leg left" />
                  <div className="leg right" />
                  <div className="figureName">{lang==='en' ? 'Other' : '对方'}</div>
                </div>

                <div className="ground" />
              </div>

              <div className="endingBox">
                <strong>{lang==='en' ? 'Laboratory Output' : '实验室输出'}</strong><br /><br />
                {storyText}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`panel ${panel==='wall'?'active':''}`}>
        <div className="card">
          <div className="btnRow" style={{justifyContent:'space-between'}}>
            <div>
              <h2>{memorialMode ? t.wallMemorial : t.wallPublic}</h2>
              <div className="small">
                {memorialMode
                  ? (lang==='en' ? 'Upload disabled. Displaying memorial-safe content only.' : '上传关闭，仅展示纪念安全内容。')
                  : (lang==='en' ? 'Anonymous upload, dense wall, date archive, coordinate search.' : '匿名上传、密集照片墙、日期归档、坐标搜索。')}
              </div>
            </div>
            <div className="btnRow">
              <button className="btn" onClick={toggleMemorial}>{memorialMode ? (lang==='en' ? 'Switch to Public' : '切回公用模式') : (lang==='en' ? 'Switch to Memorial' : '切到悼念模式')}</button>
              <button className="btn primary" onClick={addWallImage} disabled={memorialMode}>{lang==='en' ? 'Add Demo Upload' : '添加演示上传'}</button>
            </div>
          </div>
          <div className="divider" />
          <div className="grid3">
            <input className="input" placeholder={lang==='en' ? 'Search by coordinate' : '按坐标搜索'} value={searchWall} onChange={e=>setSearchWall(e.target.value)} />
            <input className="input" type="date" value={wallDate} onChange={e=>setWallDate(e.target.value)} />
            <div className="small" style={{display:'flex',alignItems:'center'}}>{lang==='en' ? 'Daily wall archive remains visible by date and coordinate.' : '支持按日期与坐标回看。'}</div>
          </div>
          <div className="divider" />
          <div className="wallGrid">
            {filteredWall.map((p:any)=>(
              <div key={p.id} className="wallCard">
                <img src={p.url} alt="" />
                <div className="wallMeta">{p.date} · {p.coord}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`panel ${panel==='globe'?'active':''}`}>
        <div className="card darkSpace" style={{padding:0,border:'none'}}>
          <div className="globeShell darkSpace">
            <canvas id="globeCanvas" ref={globeRef}></canvas>
            <div className="globeOverlay">
              <div className="globePill">{lang==='en' ? '4K floating globe · blessing mode' : '4K 悬浮地球 · 祈福模式'}</div>
              <div className="globePill">{lang==='en' ? 'Conflict zones dimmed' : '冲突地区已灰暗处理'}</div>
            </div>

            <div className="globePanel">
              <div className="globeBox">
                <h3 style={{color:'#fff'}}>{lang==='en' ? 'Global City Time + Blessing' : '全球城市时间 + 点灯祈福'}</h3>
                <div className="grid2">
                  <select className="input" value={selectedCity} onChange={e=>setSelectedCity(e.target.value)} style={{background:'rgba(255,255,255,.94)'}}>
                    {CITY_POINTS.map(c=>(
                      <option key={c.id} value={c.id}>{c.name} · {c.id} {c.active ? '' : '• memorial'}</option>
                    ))}
                  </select>
                  <div className="small" style={{color:'rgba(255,255,255,.84)',display:'flex',alignItems:'center'}}>
                    {selectedCityData.name} · {selectedCityData.id} · {nowInTz(selectedCityData.tz)}
                  </div>
                </div>
                <div className="divider" style={{background:'linear-gradient(90deg,transparent,rgba(255,255,255,.16),transparent)'}} />
                <textarea className="textarea" value={blessMsg} onChange={e=>setBlessMsg(e.target.value)} placeholder={lang==='en' ? 'Leave a brief blessing...' : '写一句简短祈福……'} style={{background:'rgba(255,255,255,.94)'}} />
                <div className="btnRow" style={{marginTop:12}}>
                  <button className="btn primary" onClick={addBlessing}>{lang==='en' ? 'Light a blessing' : '点灯祈福'}</button>
                </div>
              </div>

              <div className="globeBox">
                <h3 style={{color:'#fff'}}>{lang==='en' ? 'Archive' : '祈福存档'}</h3>
                <div className="archiveList">
                  {blessings.length ? blessings.map((b:any)=>(
                    <div key={b.id} className="archiveItem">{b.city} · {b.cityId}<br />{b.message}</div>
                  )) : <div className="archiveItem">{lang==='en' ? 'No blessing records yet.' : '暂无祈福记录。'}</div>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`panel ${panel==='growth'?'active':''}`}>
        <div className="grid2">
          <div className="card">
            <h2>{lang==='en' ? 'Personal Upgrade Route' : '个人升级路线'}</h2>
            <div className="small">
              {lang==='en'
                ? 'This layer keeps YONI from becoming a one-time tool. It records movement, variable shifts, and structural upgrades.'
                : '这个层是为了防止 YONI 变成一次性工具。它会记录你的移动、变量变化和结构升级。'}
            </div>
            <div className="divider" />
            <div className="grid3">
              <div className="kpiItem"><strong>1</strong><span className="small">{lang==='en' ? 'Stabilize' : '止血'}</span></div>
              <div className="kpiItem"><strong>2</strong><span className="small">{lang==='en' ? 'Reframe / Identity' : '重构 / 修根'}</span></div>
              <div className="kpiItem"><strong>3</strong><span className="small">{lang==='en' ? 'Script / Strategy / Position' : '脚本 / 博弈 / 位置'}</span></div>
            </div>
          </div>

          <div className="card">
            <h2>{lang==='en' ? 'Growth Archive' : '成长存档'}</h2>
            <div className="timeline">
              {growthArchive.length ? growthArchive.map((g:any)=>(
                <div key={g.id} className="archiveItem">
                  {g.note || g.action}<br />
                  <span style={{opacity:.7}}>{new Date(g.time).toLocaleString()}</span>
                </div>
              )) : <div className="archiveItem">{lang==='en' ? 'No archive yet.' : '暂无存档。'}</div>}
            </div>
          </div>
        </div>
      </section>

      <section className={`panel ${panel==='market'?'active':''}`}>
        <div className="card">
          <h2>{lang==='en' ? 'High Interaction Board' : '高互动对接板'}</h2>
          <div className="small">
            {lang==='en'
              ? 'Legal side-income roles: connect, match, promote, broker, affiliate, and exchange lightweight value.'
              : '合法副业角色：对接、撮合、推广、中介、代理、交换轻量价值。'}
          </div>
          <div className="divider" />
          <div className="marketGrid">
            {MARKET_ITEMS.map((m, i)=>(
              <div key={i} className="marketCard">
                <div className="marketTag">{m.tag}</div>
                <h3 style={{marginTop:12}}>{m.title}</h3>
                <div className="small">{m.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`panel ${panel==='account'?'active':''}`}>
        <div className="accountGrid">
          <div className="card">
            <h2>{lang==='en' ? 'Register' : '注册'}</h2>
            <form className="formGrid" onSubmit={async (e)=>{
              e.preventDefault();
              const fd = new FormData(e.currentTarget as HTMLFormElement);
              const res = await fetch('/api/auth/register', {
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body: JSON.stringify({
                  name: String(fd.get('name') || ''),
                  email: String(fd.get('email') || ''),
                  password: String(fd.get('password') || '')
                })
              });
              const data = await res.json();
              alert(data.message || 'ok');
            }}>
              <input className="input" name="name" placeholder={lang==='en' ? 'Name' : '昵称'} />
              <input className="input" name="email" type="email" placeholder="Email" />
              <input className="input" name="password" type="password" placeholder={lang==='en' ? 'Password' : '密码'} />
              <button className="btn primary" type="submit">{lang==='en' ? 'Create Account' : '创建账号'}</button>
            </form>
          </div>

          <div className="card">
            <h2>{lang==='en' ? 'Login' : '登录'}</h2>
            <form className="formGrid" onSubmit={async (e)=>{
              e.preventDefault();
              const fd = new FormData(e.currentTarget as HTMLFormElement);
              const res = await fetch('/api/auth/login', {
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body: JSON.stringify({
                  email: String(fd.get('email') || ''),
                  password: String(fd.get('password') || '')
                })
              });
              const data = await res.json();
              alert(data.message || 'ok');
            }}>
              <input className="input" name="email" type="email" placeholder="Email" />
              <input className="input" name="password" type="password" placeholder={lang==='en' ? 'Password' : '密码'} />
              <button className="btn primary" type="submit">{lang==='en' ? 'Login' : '登录'}</button>
            </form>
          </div>
        </div>

        <div className="grid2" style={{marginTop:16}}>
          <div className="card">
            <h2>{lang==='en' ? 'Profile' : '资料'}</h2>
            <div className="small">
              {lang==='en'
                ? 'Avatar upload / profile edit / password recovery need real storage + email provider to become production-grade.'
                : '头像上传 / 资料修改 / 找回密码，接入真实存储和邮件后即可成为正式生产版。'}
            </div>
          </div>
          <div className="card">
            <h2>{lang==='en' ? 'Moderation Position' : '审核立场'}</h2>
            <div className="small">
              {lang==='en'
                ? 'Neutral platform: no politics, no rumor, no pornography, no violence, no infringement, no hate.'
                : '平台保持中立：不涉政、不造谣、不色情、不暴力、不侵权、不仇恨。'}
            </div>
          </div>
        </div>
      </section>

      <section className={`panel ${panel==='about'?'active':''}`}>
        <div className="card">
          <h2>{lang==='en' ? 'About YONI' : '关于 YONI'}</h2>
          <div className="storyline">{founderStory}</div>
        </div>
      </section>

      <section className={`panel ${panel==='pay'?'active':''}`}>
        <div className="card soft">
          <h2>{lang==='en' ? 'Membership' : '会员入口'}</h2>
          <div className="storyline" style={{fontSize:34}}>
            {lang==='en'
              ? 'We are only doing value exchange\n99 RMB for a new life script\nAre you willing?'
              : '我们只是在做价值交换\n99元买一个新的人生剧本\n你愿意吗'}
          </div>
          <div className="divider" />
          <div className="btnRow">
            <button className="btn primary" onClick={async ()=>{
              const res = await fetch('/api/pay/checkout', { method:'POST' });
              const data = await res.json();
              alert(data.message || 'checkout ready');
            }}>{lang==='en' ? 'Open 99 RMB Membership' : '开通 99 元会员'}</button>
            <button className="btn ghost" onClick={()=>setPanel('home')}>{lang==='en' ? 'Continue browsing' : '继续浏览'}</button>
          </div>
        </div>
      </section>

      <div className="footer">
        <div>YONI · {lang==='en' ? 'You are not fixed' : '你不被定义'}</div>
        <div className="legalLinks">
          <a href="/legal/terms" target="_blank">{t.terms}</a>
          <a href="/legal/privacy" target="_blank">{t.privacy}</a>
          <a href="/legal/disclaimer" target="_blank">{t.disclaimer}</a>
        </div>
        <div className="copy">
          © YONI / NCRISG. All content, structures, variable systems, analysis logic, interaction logic, archives, reports, narratives, and platform mechanisms are original works belonging to the creator. Unauthorized copying, scraping, reverse engineering, commercial use, impersonation, derivative reproduction, resale, redistribution, or model theft is strictly prohibited. All legal rights are reserved. Infringement will be investigated.
        </div>
      </div>

      <a className="adminHiddenLink" href="/admin">admin</a>

      <div className="guide">
        <strong>YONI</strong>
        <div className="mini">{lang==='en' ? 'Hidden focus mode is available. Reduce noise and return to the core.' : '全站可一键抽离、静心，减少干扰，回到核心。'}</div>
        <button onClick={()=>setPanel('story')}>{lang==='en' ? 'Enter lab' : '进入实验室'}</button>
      </div>
    </div>
  );
}