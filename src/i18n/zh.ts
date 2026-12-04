import type { SiteCopy } from './types';

export const zh: SiteCopy = {
  lang: 'zh',
  seo: {
    title: 'BetterMe — 不编造经历的 AI 求职桌面应用',
    description:
      '把真实经历变成可复用的职业资产：从履历盘点、防编造简历写作、3D 岗位地图与通勤测算，到模拟面试与投递推进，100% 本地优先，免费下载桌面版。',
    ogTitle: 'BetterMe — 不编造经历的 AI 求职桌面应用',
    ogDescription:
      '一份真实经历驱动 119 套版式、3D 岗位地图、真机只读采集与中英文模拟面试。数据只存在你自己电脑上。',
  },
  nav: {
    journey: '求职全流程',
    trust: '为什么可信',
    faq: '常见问题',
    download: '下载桌面版',
    tryOnline: '在线试用',
    switchLang: 'English',
    switchLangHref: 'en/',
  },
  hero: {
    eyebrow: '本地优先 · 证据约束的个人职业工作台',
    titleLine1: 'AI 不编造你的经历',
    titleLine2: '从写简历到拿 Offer，一个桌面应用全搞定',
    subtitle:
      '先把真实经历整理成事实库，再派生多版本中英文简历、在 3D 地图上算清通勤与租房净值、做逐字诊断模拟面试。所有简历与求职记录都只存在你自己的电脑上。',
    primaryCtaMacArm: '下载 macOS 版（Apple 芯片）',
    primaryCtaMacIntel: '下载 macOS 版（Intel 芯片）',
    primaryCtaWin: '下载 Windows 版（x64）',
    primaryCtaLinux: '下载 Linux 版（AppImage）',
    primaryCtaMobile: '在电脑上下载桌面版',
    secondaryCta: '在线试用（浏览器预览）',
    metaPrefix: '当前版本',
    metaFree: '完全免费',
    metaPlatforms: '支持 macOS / Windows / Linux',
    metaOtherLink: '全部平台安装包',
    metaIntelLink: 'Intel Mac 版',
    mobileCopied: '已复制下载页链接，请在电脑浏览器打开',
    badges: ['完全免费', '100% 本地优先', '自带模型 · 支持本机离线'],
    windowTitle: 'BetterMe · 简历工作室（冰晶工作室）',
  },
  pain: {
    eyebrow: '为什么重新做一个求职软件',
    heading: '求职工具很多，但三件事一直没解决',
    items: [
      {
        title: 'AI 简历乱编数字，面试一问就露馅',
        desc: '多数工具把一段话丢给模型自由发挥，随手编出“性能提升 40%”。BetterMe 把未核实材料单独隔离，改写时一旦出现事实库之外的新数字，立即拦截并改用 [X] 占位。',
      },
      {
        title: '换套模板就重排，求职信息散在十几个标签页',
        desc: '改过一版简历忘了同步到另一版，收藏的 JD 链接失效、通勤和房租要开地图和表格两头算。BetterMe 用一份事实库驱动所有版本，写、找、面、跟进都在同一处。',
      },
      {
        title: '简历、薪资和隐私不想交给别人的云服务器',
        desc: '你的经历、目标薪资、面试复盘都属于个人敏感信息。BetterMe 把数据存进本机 SQLite 与 IndexedDB，支持连接本机 Ollama 离线运行，不强制上传云端。',
      },
    ],
  },
  journey: {
    eyebrow: '一次完整的求职旅程',
    heading: '从盘点真实经历到拿到 Offer，五步连成闭环',
    subheading: '不靠单一的“聊天框”应付所有问题，每一步都有专门的工作台。',
    acts: [
      {
        step: '第 1 步 · 盘点经历',
        title: '先理清真实做过什么，再谈怎么写',
        subtitle: '履历盘点访谈 + 唯一事实库（FactBase）',
        bullets: [
          '履历盘点访谈帮你从旧稿或零散回忆中梳理项目、职责与真实成果，支持按住说话本机转写（不上传录音）。',
          '所有经历统一沉淀进唯一事实库（FactBase），已核实指标与待核实材料明确分开标记，改一处全局同步。',
          '为不同方向派生专属简历视图时，隐藏个别条目只影响当前版本，事实库始终保留完整底稿。',
        ],
        windowTitle: '履历盘点与事实库 · FactBase',
      },
      {
        step: '第 2 步 · 写简历',
        title: '表达可以打磨，数字绝不虚构',
        subtitle: '119 套版式 · 防编造写作助手 · 一键英文 ATS',
        bullets: [
          '内置 119 套版式、60fps 拖拽排序与实时 A4 分页线；点击纸张段落直达编辑区，一键切换“视觉 | ATS 解析”视图。',
          '局部写作助手只优化句式与因果逻辑，缺数据时给出 [X] 量化占位支架提醒你补充，不会替你瞎编。',
          '一键切换英文 ATS 模式（ats-en）并附带自检清单；支持导出 PDF、DOCX、Markdown、RenderCV YAML、JSON Resume 及可离线打开的交互式 HTML 作品集（默认脱敏联系方式）。',
        ],
        windowTitle: '简历工作室 · 119 套版式与写作助手',
      },
      {
        step: '第 3 步 · 找工作',
        title: '看清真实办公楼、通勤圈与外企直招',
        subtitle: '3D 岗位地图 · 通勤租房净值 · 真机只读采集',
        bullets: [
          '3D 岗位地图通过四级实证反查真实办公地址（支持最多 200 岗分批核对），叠加 15 / 30 / 45 / 60 分钟地铁等时圈、黄金居住圈、周边微环境雷达，以及扣租后的可支配净值与有效时薪对比。',
          '内置外企视角与 15 家在华外企官网直招精选包（支持 Workday、Eightfold PCS、Workable、SmartRecruiters、Greenhouse 官方源），并从 JD 原文提取正编/外包、混合办公天数与英文环境信号。',
          '真机镜像视觉采集（macOS iPhone 镜像 / Android adb + scrcpy，本机 Vision OCR 约 708ms/屏）：支持在 BOSS直聘、51JOB、猎聘、LinkedIn、智联招聘 上严格只读整理岗位，底层拦截投递与沟通动作，遇到登录或验证码立即交由人工接管。',
        ],
        windowTitle: '3D 岗位地图 · 通勤等时圈与真机只读采集',
        phoneUseTag: '真机镜像 · 只读采集',
        phoneUseTitle: '真机镜像采集演示视频即将上线',
        phoneUseDesc:
          '在自己的手机镜像画面中只读识别 BOSS直聘 / 51JOB / 猎聘 / LinkedIn / 智联招聘 岗位详情，遇到登录与验证码立即暂停交由人工接管，经你审核后再入库。',
        disclaimer:
          '采集全程只读，由你本人在自己设备上操作；平台名称与商标归各自所有者，BetterMe 与其无关联。',
      },
      {
        step: '第 4 步 · 准备面试',
        title: '用自己的真实简历做中英文攻防演练',
        subtitle: '逐字原答诊断 · 靶向训练工坊 · 可离线运行',
        bullets: [
          '基于你选择的岗位 JD 与事实库，进行中文或英文技术面、行为面一问一答模拟面试。',
          '每一轮都会逐字引用你的原答做针对性诊断，明确指出逻辑漏洞或缺少证据的地方。',
          '暴露出的薄弱题目可一键送入按需训练工坊做靶向复练；支持调用本机 Ollama 模型离线练习。',
        ],
        windowTitle: 'AI 顾问与按需训练工坊 · 模拟面试',
      },
      {
        step: '第 5 步 · 持续推进',
        title: '每天打开就知道下一步该推哪件事',
        subtitle: '今日中枢 · 投递跟进 · 20 节点 Autopilot',
        bullets: [
          '今日与目标中枢（零自动模型消耗）打开即汇总资产就绪度、待续接任务、到期复测与在跟进岗位队列。',
          '意向对话寻岗可在受限沙箱里对比多份 Offer 与薪资方案，投递记录与跟进状态统一留在本地工作台。',
          '20 节点 Autopilot 可视化编排求职任务，登录、验证码与最终提交始终保留人工确认，绝不越权自动投递。',
        ],
        windowTitle: '今日与目标中枢 · 20 节点 Autopilot',
      },
    ],
  },
  trust: {
    eyebrow: '为什么敢把求职资料交给它',
    heading: '不编造、不出门、不锁死',
    subheading: '可信不是一句口号，而是写进数据流与校验层的硬规则。',
    diagram: {
      step1: '你的真实经历',
      step2Title: '唯一事实库 FactBase',
      step2Verified: '✓ 已核实指标',
      step2Pending: '⚠ 待核实隔离区',
      step3: 'AI 表达润色',
      step4Title: '防编造守卫',
      step4Desc: '拦截新出现的数字，改为 [X] 占位提示',
      step5: '可溯源简历与导出',
    },
    pillars: [
      {
        title: '100% 本地优先，数据不出电脑',
        desc: '个人资料、事实库、岗位库和面试记录都保存在本机 SQLite 与 IndexedDB 中，支持多租户隔离、检查点备份与标准 JSON Resume 随时导出带走，还可通过本地 MCP Server 安全对接你的编辑器。',
      },
      {
        title: '模型自由，也可以完全离线',
        desc: '应用本身不绑定模型厂商：支持填写 DeepSeek、OpenAI、Gemini 的 API Key，支持连接已有 ChatGPT 账号，也支持本机 Ollama 离线推理；不配置 AI 也能正常编辑、套用 119 套版式和导出。',
      },
      {
        title: '关键操作永远人工在环',
        desc: '真机采集底层拦截写入，AI 改写必须逐条确认后才写入事实库；登录、验证码与最终投递提交始终交由你自己操作。',
      },
    ],
  },
  desktop: {
    eyebrow: '桌面端体验',
    heading: '像系统自带一样顺手的桌面工作台',
    subheading: '不只是把网页套个壳：桌面端内置本地服务，冷启动 p50 提速 6.72×，支持全键盘操作与深浅双色。',
    features: [
      {
        title: 'macOS Sequoia 风格桌面外壳',
        desc: '支持动态航拍壁纸、桌面小组件、窗口化 Launchpad 与可拖拽宽度的侧边栏。',
      },
      {
        title: '⌘K 全局命令面板与录键',
        desc: '不离开键盘就能切换工作台、切主题或导出；系统设置支持任意快捷键录制与冲突检测。',
      },
      {
        title: '冰晶日光 / 黑曜石双主题',
        desc: '随系统明暗自动切换，长时间编辑简历不刺眼，夜间看 3D 岗位地图更清晰。',
      },
    ],
    shortcutsWindowTitle: '系统设置 · 键盘快捷键自定义',
    shellPlaceholderTitle: 'Sequoia 风格桌面外壳演示即将上线',
    shellPlaceholderDesc: '包含动态壁纸、桌面小组件、Launchpad 与侧栏拖拽调节的桌面端实机录屏即将补齐。',
  },
  compare: {
    eyebrow: '一眼看清差别',
    heading: '常见 AI 简历工具 vs BetterMe',
    colDimension: '维度',
    colOther: '常见 AI 简历工具',
    colBetterMe: 'BetterMe 桌面端',
    rows: [
      {
        dimension: '数据归属',
        other: '留在第三方云服务器，迁移和删除受限',
        betterMe: '100% 存在本机，支持标准格式随时备份与导出',
      },
      {
        dimension: '数字真实性',
        other: '模型随手编造量化百分比，容易面试翻车',
        betterMe: '未核实材料单独隔离，新增数字自动拦截并用 [X] 提醒',
      },
      {
        dimension: '排版与导出',
        other: '少数固定样式，换模板常要重新粘贴排版',
        betterMe: '119 套版式 + 一键英文 ATS，一份事实库实时投影导出',
      },
      {
        dimension: '找岗位决策',
        other: '扁平列表和过期链接，地址通勤靠自己查',
        betterMe: '3D 地图反查真实办公楼、通勤等时圈与扣租净值测算',
      },
      {
        dimension: '面试与推进',
        other: '写完简历就结束，需要再换好几个工具',
        betterMe: '中英文模拟面试逐字诊断 → 靶向复练 → 今日中枢跟进',
      },
    ],
  },
  faq: {
    eyebrow: '下载前你可能想问',
    heading: '常见问题',
    items: [
      {
        q: 'BetterMe 真的完全免费吗？',
        a: '是的，桌面客户端与浏览器预览都可以免费下载和使用。AI 能力采用“自带模型（BYOK）”方式：你可以填写 DeepSeek、OpenAI 或 Gemini 的 API Key，连接 ChatGPT 账号，或使用本机 Ollama 完全离线运行，模型费用直接由你的模型服务商结算；如果不配置任何 AI，仍然可以免费使用简历编辑、119 套版式切换、ATS 纯文本诊断以及全格式导出。',
      },
      {
        q: '我的简历和隐私数据存在哪里？会被用来训练模型吗？',
        a: '你的个人资料、事实库、岗位收藏和面试记录全部存储在你自己的电脑本地（SQLite 与浏览器 IndexedDB）。BetterMe 没有中心服务器收集你的简历内容；仅在你主动发起 AI 对话或改写时，将你本次勾选授权的片段发送给你自己配置的模型接口（使用 Ollama 时则完全不出本机）。',
      },
      {
        q: 'macOS 打开时提示“已损坏”或“无法验证开发者”怎么办？',
        a: '当前 macOS 安装包使用本地 ad-hoc 签名，尚未经过苹果商业公证。如果双击后提示“无法验证开发者”，请前往「系统设置 → 隐私与安全性」点击「仍要打开」；如果提示“已损坏，无法打开”，在终端执行一行命令移除隔离属性即可：xattr -cr /Applications/BetterMe.app（点击页面上的下载按钮会自动弹出带一键复制的指引）。',
      },
      {
        q: 'Windows 安装时弹出蓝色保护提示怎么办？',
        a: '由于 Windows 安装包暂未购买商业代码签名证书，首次运行会弹出 Windows Defender SmartScreen 提示。点击提示框中的「更多信息」，再点击「仍要运行」即可正常安装；安装前也可以核对发布的 SHA256 校验值。',
      },
      {
        q: '支持哪些操作系统和芯片？',
        a: '支持 macOS（Apple Silicon M 系列 arm64 与 Intel x64，提供 .dmg）、Windows（x64，提供 -setup.exe 安装包）以及 Linux（x64，glibc ≥ 2.34，提供 .AppImage）。',
      },
      {
        q: '使用真机镜像岗位采集功能需要什么条件？',
        a: '该功能为完全可选功能。如果在 macOS 上使用 iPhone 镜像采集，需要系统的 Apple 连续互通支持，并在系统设置中授予 BetterMe「屏幕录制」与「辅助功能」权限；如果使用 Android 手机，需要在本机准备好 adb 与 scrcpy。所有采集过程严格只读，不会自动替你投递或发消息。',
      },
      {
        q: '如何校验下载的安装包没有被篡改？',
        a: '每次发布都会同时附带各平台的 SHA256SUMS-*.txt 校验文件。在 macOS / Linux 终端运行 shasum -a 256 <安装包文件名>，或在 Windows PowerShell / CMD 运行 certutil -hashfile <安装包文件名> SHA256，与对应 SHA256SUMS 文件中的哈希比对一致即可。',
      },
    ],
  },
  download: {
    eyebrow: '免费下载桌面版',
    heading: '把求职工作台装回你自己的电脑',
    subheading: '选择你的操作系统安装包，附带 SHA256 校验文件，安装只需一分钟。',
    versionLabel: '最新版本',
    changelogLabel: '查看更新日志',
    shaLabel: 'SHA256 校验',
    downloadBtn: '立即下载',
    recommendedTag: '适配当前设备',
    cards: [
      {
        id: 'mac-arm',
        title: 'macOS · Apple 芯片',
        arch: 'M1 / M2 / M3 / M4 (arm64)',
        format: '.dmg 安装包',
        note: '含 iPhone 镜像视觉采集等完整桌面能力',
        fallbackSize: '约 140 MB',
      },
      {
        id: 'mac-x64',
        title: 'macOS · Intel 芯片',
        arch: 'Intel (x64)',
        format: '.dmg 安装包',
        note: '适用于 Intel 处理器的 Mac 电脑',
        fallbackSize: '约 145 MB',
      },
      {
        id: 'win-x64',
        title: 'Windows',
        arch: 'Windows 10 / 11 (x64)',
        format: '-setup.exe 安装包',
        note: '支持自定义安装路径与 Android 真机镜像',
        fallbackSize: '约 120 MB',
      },
      {
        id: 'linux-x64',
        title: 'Linux',
        arch: 'x64 (glibc ≥ 2.34)',
        format: '.AppImage 免安装镜像',
        note: '赋予可执行权限即可直接运行',
        fallbackSize: '约 130 MB',
      },
    ],
  },
  installGuide: {
    close: '关闭',
    titlePrefix: '正在下载',
    subtitle: '当前版本未购买商业代码签名证书，首次打开如遇系统拦截，按下面两步即可放行：',
    copyBtn: '复制命令',
    copiedBtn: '已复制',
    shaTitle: '安全校验（可选）',
    mac: {
      steps: [
        '双击下载完成的 .dmg 文件，将 BetterMe 拖入「应用程序（Applications）」文件夹。',
        '首次打开如遇拦截，按下面对应提示处理即可：',
      ],
      damagedTip: '若提示「已损坏，无法打开」：打开「终端」粘贴并运行下面命令，然后重新双击打开。',
      damagedCmd: 'xattr -cr /Applications/BetterMe.app',
      gatekeeperTip: '若提示「无法验证开发者」：打开「系统设置 → 隐私与安全性」，拉到底部点击「仍要打开」。',
      shaCmd: 'shasum -a 256 ~/Downloads/BetterMe-*.dmg',
    },
    win: {
      steps: [
        '双击运行下载好的 BetterMe-*-setup.exe 安装包。',
        '若出现蓝色「Windows 已保护你的电脑」提示，按下面操作放行：',
      ],
      smartScreenTip: '点击提示文字下方的「更多信息」，随后右下角会出现「仍要运行」按钮，点击即可继续安装。',
      shaCmd: 'certutil -hashfile BetterMe-setup.exe SHA256',
    },
    linux: {
      steps: [
        '在终端为下载的 .AppImage 文件赋予可执行权限并启动：',
      ],
      chmodCmd: 'chmod +x BetterMe-*.AppImage && ./BetterMe-*.AppImage',
      shaCmd: 'sha256sum BetterMe-*.AppImage',
    },
  },
  footer: {
    copyright: '© BetterMe · 本地优先的个人职业工作台',
    github: '官网与发布仓库',
    changelog: '版本发布说明',
    tryOnline: '在线试用',
    switchLang: 'English',
    switchLangHref: 'en/',
  },
};
