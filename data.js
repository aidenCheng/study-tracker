window.DB = {
  streakDays: 105,
  totalPlans: 701,
  metrics: [
    { key:"todayStudy", name:"今日学习时间", value:"1.8h" },
    { key:"todaySport", name:"运动户外时间", value:"0.2h" },
    { key:"todayTasks", name:"今日任务数量", value:"5/5" },
    { key:"todayRate", name:"今日完成率", value:"100%" },
    { key:"stats", name:"统计图表汇总", value:"" },
    { key:"badges", name:"荣誉勋章墙", value:"解锁 24/40" },
    { key:"grades", name:"成绩统计追踪", value:"" },
    { key:"points", name:"积分奖励商城", value:"20" }
  ],
  plans: [
    { cat:"英语", tag:"en", title:"听读英语课文", sub:"内容：听英语，跟读课文  ·  实际时间：11:32-09:33", t:"00:00:36", status:"逾期完成" },
    { cat:"运动", tag:"sport", title:"跳绳", sub:"内容：跳绳不低于500个  ·  实际时间：09:33-09:34", t:"00:00:35", status:"逾期完成" },
    { cat:"语文", tag:"cn", title:"完成期中卷", sub:"内容：完成期中卷  ·  实际时间：15:00-15:14", t:"00:13:40", status:"计时完成" },
    { cat:"语文", tag:"cn", title:"书写纸", sub:"内容：书写纸  ·  实际时间：12:36-12:46", t:"00:09:34", status:"计时完成" },
    { cat:"语文", tag:"cn", title:"作文", sub:"内容：写作文  ·  实际时间：10:08-11:03", t:"00:55:54", status:"计时完成" },
    { cat:"英语", tag:"en", title:"常规作业1", sub:"内容：试卷一张  ·  实际时间：17:02-17:27", t:"00:25:40", status:"计时完成" },
    { cat:"英语", tag:"en", title:"复习巩固", sub:"内容：复习Unit1-5  ·  实际时间：10:52-11:22", t:"00:30:00", status:"手动完成" },
    { cat:"数学", tag:"math", title:"常规作业1", sub:"内容：学法第19, 20, 22  ·  实际时间：16:01-17:01", t:"01:00:16", status:"计时完成" }
  ],
  badges: [
    { icon:"🏅", name:"时间小新芽", desc:"学习时间累计达 50 小时" },
    { icon:"🧠", name:"知识探险家", desc:"累计学习计划 200 次" },
    { icon:"🔥", name:"智慧萤火虫", desc:"学习时间累计达 100 小时" },
    { icon:"🌟", name:"星空小学霸", desc:"学习时间累计达 150 小时" },
    { icon:"⏳", name:"永恒时间大师", desc:"学习时间累计达 200 小时", locked:true }
  ],
  grades: [
    { subject:"英语", title:"第五次考试", date:"2025-11-06", target:97, avg:78, top:100, score:"100/100", level:"学神" },
    { subject:"数学", title:"第二次考试", date:"2025-11-05", target:98, avg:71, top:100, score:"100/100", level:"学神" },
    { subject:"英语", title:"英语测试六", date:"2025-11-04", target:100, avg:90, top:100, score:"80/100", level:"待提高", warn:true },
    { subject:"语文", title:"第一次单元测试", date:"2025-11-04", target:99, avg:89, top:100, score:"100/100", level:"学神" }
  ],
  rewards: [
    { name:"安静书", cost:20, icon:"📘" },
    { name:"动物森友会", cost:10, icon:"🎮" },
    { name:"布偶玩具", cost:20, icon:"🧸" }
  ],
  criteria: [
    "特定任务完成次数达到",
    "周学习目标达成次数",
    "（重复）单日任务完成率达标",
    "（重复）单日学习时间达到（小时）",
    "（重复）单周特定任务达成次数",
    "（重复）单月完成任务数达到",
    "（重复）单月学习时长达到"
  ]
};
