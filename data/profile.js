window.RESUME_DATA = {
  meta: {
    title: "柳牧也 · 个人简历",
    description: "上海第二工业大学自动化专业在读，专注 AI 工具与工作流落地实践。",
    updatedAt: "2026-12-09"
  },
  profile: {
    name: "柳牧也",
    nameEn: "LIU MUYE",
    headline: "自动化专业在读 × AI 工具与工作流落地实践者",
    location: "上海",
    status: "2026 级本科在读",
    email: "lmy2007dh@outlook.com",
    github: ""
  },
  education: [
    {
      school: "上海第二工业大学",
      major: "自动化（本科）",
      period: "2026.09 – 至今",
      gpa: "",
      notes: [
        "主修核心课程：高等数学、工程制图、大学英语（阶段目标：冲刺国家奖学金）。",
        "并行推进工科专业基础与 AI 工具工程化实践，坚持以终为始、复利优先的成长体系。"
      ]
    }
  ],
  experiences: [
    {
      org: "2027 挑战杯项目团队",
      role: "项目组负责人",
      period: "2026.11 – 至今",
      bullets: [
        "通过答辩面试入选项目总群分组负责人，承担组内选题方向论证、资料收集与任务拆解。",
        "统筹推进首版作品申报书、20 页作品介绍 PPT 及汇总表等核心交付材料。"
      ]
    },
    {
      org: "DOAI（DoBe 全球 AI 创客大会）",
      role: "实战工作坊与企业落地分论坛参与",
      period: "2026.12",
      bullets: [
        "参与「浪尖儿 AI Workshop · Skills 实战工作坊」现场实操及「商汤小浣熊 AI+FDE 企业落地分论坛」，紧跟一线 AI 社区实践。"
      ]
    }
  ],
  projects: [
    {
      id: "english-workbench",
      featured: true,
      isFlagship: true,
      name: "英语工作台（English Workbench v8）",
      role: "个人独立开发 · 离线优先 PWA 应用",
      period: "2026.11",
      liveUrl: "https://english-workbench-89046.app.workbuddy.host/?sharecode=BZ3T2F4CK3",
      star: {
        problem: "传统背词软件强迫打卡、离线不可用且缺乏真实口语陪练闭环。",
        action: "采用纯静态 HTML/CSS/JS + Service Worker 打造零构建 PWA，集成 6 角色 AI 语音陪练、墨墨式 SRS 刷词、99 条词根词缀、真题计时与云同步。",
        result: "稳定迭代至 v8 并公网运行，内置 645 条发音音频及每周自动邮件学习报告。"
      },
      drawer: {
        stack: ["HTML/CSS/JS", "PWA / Service Worker", "AI 语音陪练", "墨墨式 SRS", "RLS 云同步", "自动化周报"],
        highlights: [
          "零构建纯静态架构，手机浏览器打开即可添加到主屏幕离线使用，支持静默版本检测更新。",
          "6 个独立风格的 AI 口语陪练教练，支持语音识别与回听打分；听力模块支持盲听、影子跟读与听写对照。",
          "覆盖四级 / 六级 / 考研三档高频词库与 99 条词根词缀，内置真题计时与错题本。",
          "数据与隐私分离：学习进度本地 localStorage + 云端 RLS 隔离同步，API Key 仅存本机永不上云。"
        ],
        images: []
      }
    },
    {
      id: "advisor-knowledge-engineering",
      featured: true,
      isFlagship: false,
      name: "专属人生顾问知识工程（思维模型库）",
      role: "知识架构与提示词蒸馏",
      period: "2026.11 – 12",
      liveUrl: "",
      star: {
        problem: "传统知识收藏停留在「存而不用」，直接问大模型易出现幻觉泛化与无依据编造。",
        action: "制定「原文 / 推测严格分离」蒸馏规范，基于官方公开全文开展 8 轮聚焦精读，抽象可迁移决策模型并建立调用协议。",
        result: "沉淀 23 篇原著、28 个思维模型、58 条金句与 149 处官方溯源链接（101.5 KB），已投入日常决策复用。"
      },
      drawer: {
        stack: ["Obsidian 知识工程", "Prompt 蒸馏规范", "信息溯源体系", "版权合规管理"],
        highlights: [
          "建立双层刚性规范：所有原典引用附官方公开全文链接，面向个人处境的迁移推断一律显式标注「推测」。",
          "覆盖调查研究、主要矛盾分析、资源聚焦、持久战节奏等 28 个可迁移决策模型。",
          "已固化为按需触发的顾问调用机制，避免为凑篇数盲目堆砌低价值资料。"
        ],
        images: []
      }
    },
    {
      id: "ai-skills-and-ppt-engineering",
      featured: true,
      isFlagship: false,
      name: "自制 AI Skill 工程与个性化讲义全册交付",
      role: "Skill 开发 / 自动排版质检 / 竞赛 PPT 重构",
      period: "2026.11 – 12",
      liveUrl: "",
      star: {
        problem: "高频学习讲义、学科辅导与竞赛级 PPT 制作重复劳动重，单次 AI 对话产出难以稳定复用到真实用户。",
        action: "封装 universal-study-handout（含 101KB 排版引擎与 6 维自动质检）及 general-tutor 通用私教 Skill；沉淀 XML 主题解析 + Editorial Design 竞赛 PPT 与 ffmpeg 视频增强流水线。",
        result: "落地真实用户定制——为高中生交付人教版生物必修一全册 6 章全彩一本通，另产出同济高数双格式样刊及多套竞赛答辩 PPT。"
      },
      drawer: {
        stack: ["Python", "Skill 工程化封装", "自动排版与 6 维质检", "python-pptx / XML 解析", "ffmpeg 滤镜链"],
        highlights: [
          "universal-study-handout 支持 1:1 同步页码 PDF + 可编辑 Word 双格式输出与程序自动硬检闭环。",
          "已为真实高中生完成人教版生物必修一第 1–6 章全册个性化讲义交付，跑通「造工具 → 真实规模化交付」闭环。",
          "general-tutor 封装费曼与西蒙学习法、错题本/思维导图模板及工作区初始化脚本。",
          "沉淀竞赛级 Editorial Design 开放排版规范与 ffmpeg 轻降噪 / 锐化 / 1080p 放大链路。"
        ],
        images: []
      }
    },
    {
      id: "aigc-short-series",
      featured: false,
      isFlagship: false,
      name: "AIGC 独立系列短片（5 集）与漫剧流程工具包",
      role: "独立制作与流程沉淀",
      period: "2026",
      liveUrl: "",
      star: {
        problem: "AI 视频生成易出现角色与镜头风格割裂，缺乏可复用的标准化制作流程。",
        action: "独立完成 5 集 AIGC 系列短片制作，并整理剧本诊断、角色场景道具模板、分镜设计、提示词与剪辑配乐 5 套知识工具包。",
        result: "跑通从剧本打磨到成片输出的完整 AIGC 创作闭环。"
      },
      drawer: {
        stack: ["AIGC 视频生成", "分镜与镜头设计", "提示词工程", "剪辑与配乐"],
        highlights: [
          "沉淀 5 套模块化漫剧制作工具包，将单次创作经验固化为可复用流程资产。"
        ],
        images: []
      }
    }
  ],
  skills: [
    {
      group: "AI 协作与工作流",
      items: ["Prompt 工程（七段强化法）", "Skill 封装与打包校验", "AI 辅助应用开发", "Dify / n8n（学习中）"]
    },
    {
      group: "轻量化工程与知识系统",
      items: ["纯静态 PWA / Service Worker", "GitHub 基础协作", "Obsidian 知识库架构", "定时自动化脚本"]
    },
    {
      group: "多媒体与办公工程",
      items: ["python-pptx / XML 主题解析", "Editorial Design 排版", "ffmpeg 命令行滤镜链", "剪映脚本接口"]
    }
  ],
  certifications: [
    {
      name: "达摩院「人工智能训练师」高级认证",
      issuer: "达摩院-机器智能技术事业部（阿里云）",
      date: "2026-11",
      image: "assets/certs/ai-trainer-advanced.webp"
    },
    {
      name: "达摩院「人工智能训练师」初级认证",
      issuer: "达摩院-机器智能技术事业部（阿里云）",
      date: "2026-10",
      image: "assets/certs/ai-trainer-junior.webp"
    },
    {
      name: "「AI 时代运营新势力实训计划」实训证明",
      issuer: "阿里云 × 国际人学校（表现优异）",
      date: "2026-10",
      image: "assets/certs/aliyun-internship.webp"
    }
  ]
};
