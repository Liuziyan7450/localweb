const mapping = {
  文训铸魂: {
    报国砺志: [1, 4],
    军工润心: [2, 5],
    岗行践悟: [3, 6]
  },
  匠训砺行: {
    匠心赋能: [7, 8],
    项目砺技: [9, 10],
    赛展提质: [11, 12]
  },
  武训立身: {
    军事强能: [13, 14, 15],
    心理赋能: [17],
    作风塑型: [16, 18]
  }
};

const pointDefinitions = {
  1: '日看新闻学理论落实情况',
  2: '月讲军工写心得落实情况',
  3: '季访红馆走船企落实情况',
  4: '微研讨参与质量',
  5: '微宣讲开展效果',
  6: '微实践落地成效',
  7: '特色课程学习成效',
  8: '船舶军工资源库使用情况',
  9: '真实船舶项目参与情况',
  10: '季评项目质量达标情况',
  11: '期赛技能水平表现',
  12: '年展成果作品质量',
  13: '日常体能训练落实情况',
  14: '每月体质测试达标情况',
  15: '船舶特色科目训练成效',
  16: '半军事化住宿管理遵守情况',
  17: '军事比武参与及表现',
  18: '重大赛会安保任务完成情况'
};

const studentProfile = {
  studentId: 'JXVTU20230018',
  name: '刘昊然',
  grade: '2023级',
  className: '船舶智能制造3班',
  major: '船舶工程技术',
  level: '本科',
  gender: '男',
  nation: '汉族',
  phone: '138-0000-2819',
  status: '在读（军工素养重点跟踪）'
};

const topStats = [
  { label: '总评分', value: 88.4, unit: '分' },
  { label: '学分差额', value: 2, unit: '分' },
  { label: '补考重修', value: 1, unit: '门' },
  { label: '未归还书籍', value: 0, unit: '本' },
  { label: '助学贷款金额', value: 8000, unit: '元' },
  { label: '家庭困难认定', value: '一般困难', unit: '' },
  { label: '勤工助学工资', value: 1560, unit: '元/月' }
];

const evaluationRecords = [
  { id: 1, module: '文训铸魂', dimension: '报国砺志', date: '2026-02-15', score: 85, remark: '完成日报记录' },
  { id: 2, module: '文训铸魂', dimension: '军工润心', date: '2026-02-16', score: 88, remark: '心得结构完整' },
  { id: 3, module: '文训铸魂', dimension: '岗行践悟', date: '2026-02-17', score: 81, remark: '访企记录详实' },
  { id: 4, module: '文训铸魂', dimension: '报国砺志', date: '2026-02-19', score: 90, remark: '研讨组织积极' },
  { id: 5, module: '文训铸魂', dimension: '军工润心', date: '2026-02-20', score: 86, remark: '微宣讲表达清晰' },
  { id: 6, module: '文训铸魂', dimension: '岗行践悟', date: '2026-02-22', score: 84, remark: '实践闭环清楚' },
  { id: 7, module: '匠训砺行', dimension: '匠心赋能', date: '2026-02-24', score: 92, remark: '课程达标优' },
  { id: 8, module: '匠训砺行', dimension: '匠心赋能', date: '2026-02-25', score: 89, remark: '资源库利用率高' },
  { id: 9, module: '匠训砺行', dimension: '项目砺技', date: '2026-02-26', score: 87, remark: '参与深度良好' },
  { id: 10, module: '匠训砺行', dimension: '项目砺技', date: '2026-02-28', score: 85, remark: '阶段质量稳定' },
  { id: 11, module: '匠训砺行', dimension: '赛展提质', date: '2026-03-01', score: 91, remark: '竞赛技能突出' },
  { id: 12, module: '匠训砺行', dimension: '赛展提质', date: '2026-03-03', score: 90, remark: '展评表现优秀' },
  { id: 13, module: '武训立身', dimension: '军事强能', date: '2026-03-04', score: 83, remark: '体能训练达标' },
  { id: 14, module: '武训立身', dimension: '军事强能', date: '2026-03-05', score: 86, remark: '体测提升明显' },
  { id: 15, module: '武训立身', dimension: '军事强能', date: '2026-03-06', score: 82, remark: '特色科目稳定' },
  { id: 16, module: '武训立身', dimension: '作风塑型', date: '2026-03-08', score: 88, remark: '管理执行良好' },
  { id: 17, module: '武训立身', dimension: '心理赋能', date: '2026-03-09', score: 79, remark: '比武参与积极' },
  { id: 18, module: '武训立身', dimension: '作风塑型', date: '2026-03-10', score: 87, remark: '安保任务完成' }
].map((item) => ({
  ...item,
  pointName: pointDefinitions[item.id]
}));

const students = [
  studentProfile,
  {
    studentId: 'JXVTU20230021',
    name: '王明昊',
    grade: '2023级',
    className: '船舶智能制造1班',
    major: '船舶工程技术',
    level: '本科',
    gender: '男',
    nation: '汉族',
    phone: '139-1111-6652',
    status: '在读'
  },
  {
    studentId: 'JXVTU20240007',
    name: '李诗雨',
    grade: '2024级',
    className: '智能焊接2班',
    major: '智能焊接技术',
    level: '专科',
    gender: '女',
    nation: '回族',
    phone: '137-2211-7188',
    status: '在读'
  }
];
