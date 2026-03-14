Page({
  data: {
    // 姓名
    name: "张三",
    
    // 联系方式（使用对象数组）
    contacts: [
      {
        type: "phone",  // 联系方式类型：phone（电话）、email（邮箱）、wechat（微信）、qq（QQ）
        value: "13800138000",  // 联系方式值
        label: "电话"  // 显示标签
      },
      {
        type: "email",
        value: "zhangsan@example.com",
        label: "邮箱"
      },
      {
        type: "wechat",
        value: "zhangsan_wechat",
        label: "微信"
      }
    ],
    
    // 专业年级（多个，每项有类型和内容）
    education: [
      {
        type: "major",  // 类型：major（专业）、grade（年级）、school（学校）
        content: "计算机科学与技术"  // 内容
      },
      {
        type: "grade",
        content: "2022级"
      },
      {
        type: "school",
        content: "某某大学"
      }
    ],
    
    // 技能标签（多个）
    skills: ["JavaScript", "React", "Node.js", "UI设计"],
    
    // 个人简介
    bio: "热爱编程，喜欢挑战新技术，有较强的团队协作能力。曾参与多个项目开发，具备良好的问题解决能力。"
  },
  
  // 技能标签点击事件处理函数
  onSkillTap: function(e) {
    // 获取点击的技能名称
    const skill = e.currentTarget.dataset.skill;
    // 显示提示
    wx.showToast({
      title: `你点击了：${skill}`,
      icon: 'none',
      duration: 1500
    });
  }
});