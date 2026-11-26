# Project brief: 帮助

## The competition

- I’m entering the Presidential SI Challenge (Standard Track), a national K–12 competition. My age group: Middle school (grades 6–8)
- Judges score only a written entry (a PDF of up to 10 pages) and a video of up to 4 minutes. They reward a clear understanding of the problem and a sensible use of AI.
- My deadlines: 请老师帮你注册。2026年12月18日下午5点  
提交您的参赛作品。2026年12月23日下午5点

## The problem

- 在学校的人会查找资料
- Impact area: Something else
- Why it matters (impact): 查找资料变得更快
- Evidence it’s real: “在学校的人会因为学习而感到困扰”是真实存在的。下面是可靠资料中的证据。注意：这些数字能说明“很多学生感到学习压力或心理困扰”，但不一定证明学习是唯一原因。
  1. 很多学生觉得学校功课有压力
     - 事实：在2021/22年的调查中，63%的15岁女生和43%的15岁男生说自己因学校功课感到压力。
     - 网站：OECD（经济合作与发展组织）
     - 准确页面：Child, Adolescent and Youth Mental Health in the 21st Century
  2. 考试和成绩会让很多学生焦虑
     - 事实：OECD报告说，在多个国家的学生中，65%担心考出差成绩，55%担心考试失败。
     - 网站：OECD
     - 准确页面：Child, Adolescent and Youth Mental Health in the 21st Century
  3. 美国高中生中，很多人有心理困扰
     - 事实：美国疾病控制与预防中心（CDC）报告说，2023年约29%的美国高中生表示，过去30天里自己的心理健康大部分时间或一直“不好”。这里包括压力、焦虑和抑郁。
     - 网站：美国疾病控制与预防中心（CDC）
     - 准确页面：Mental & Physical Health Status

这些证据说明：学习、功课、考试和成绩压力确实会让许多学生感到困扰。这个问题可能影响情绪、心理健康和学习表现。

- What people told me: 找不到资料

## My solution

- My AI’s job: 可以让ai整理板书
- Tools that already exist, and how mine is different: 可以对笔记进行总结添加标记添加日期
- Safety plan:
  - 身体安全：AI 把板书整理错，学生照做后可能受伤。在回答开头显示：“请和老师核对，AI 可能出错。”涉及实验、药物、运动或安全操作时，AI 不给决定性建议，只建议询问老师，并链接学校或政府可信来源。
  - 情绪安全：回答可能不友善、吓人，或被用来嘲笑同学。设规则：不生成侮辱、威胁、歧视或针对同学的内容；发现欺凌或自残相关内容时，温和地建议告诉老师、家长或辅导员。
  - 数据安全：学生可能上传姓名、脸、声音、学号或私人信息。上传前提醒：“请遮住姓名、学号、脸和联系方式。”默认不保存板书图片或聊天内容；不把数据用于广告，并限制谁可以查看。
  - 账号和学校资料泄露：别人可能看到学生的聊天或板书。使用登录权限、加密传输和自动删除；老师只能看到自己班级需要的内容。发生泄露时，要立即通知学校和受影响的人。
  - AI 答错或漏掉重要内容，学生却以为它一定正确。每次整理后显示“请对照原板书检查”，保留原图片供比较；提供“报告错误”按钮，并让老师能够修改结果。
  - 有人提出与学习无关或有害的问题。把 AI 限制在“整理和解释学习材料”；对危险、违法、色情、欺凌或明显无关的问题礼貌拒绝，并建议联系老师、家长或其他可信成年人。

## 需要注意的规则和指南

- COPPA（儿童在线隐私保护法）：如果服务面向 13 岁以下儿童并收集个人信息，通常需要家长同意，并要清楚说明收集什么、怎么使用。查看美国联邦贸易委员会 COPPA 官方说明。
- FERPA（家庭教育权利和隐私法）：学校保存的、与学生有关的资料可能属于教育记录；学校需要保护其中的个人信息。美国教育部 FERPA 官方说明。
- CIPA（儿童互联网保护法）：部分接受联邦网络资金的学校和图书馆需要过滤有害内容，并教育学生安全、负责任地使用网络。FCC 官方说明。
- NIST 生成式 AI 风险管理指南：这是一个自愿使用的 AI 安全框架，建议测试错误、记录风险并持续改进。NIST AI 风险管理框架和生成式 AI 指南。

这些法律是否直接适用于你的项目，要由学校、家长和老师根据项目地点、年龄和数据保存方式进一步确认。

## My MVP features (build these first, in this order)

1. The user can use AI to organize their class notes.
2. The user can summarize important points from their notes.
3. The user can add tags to different sections of their notes.
4. The AI gives correct, safe answers to real questions.

## Maybe later (not yet)

- The user can date their notes for better organization.
- The user can review the original notes alongside AI summaries.
- The user can report errors found in AI-generated summaries.
- The user can receive a reminder to check with a teacher before relying on AI.
- The user can access safety guidelines for using the app responsibly.
- The user can ask for help with specific topics in their notes.
- The user can receive polite refusals for off-topic or harmful questions.
- The user can view a list of trusted resources for further learning.
- The user can upload note images while hiding personal information.
- The user can delete their uploaded notes after use for privacy.
- The user can see a log of their interactions with the AI during the session.
- The user can be notified if their data may have been compromised.

## My AI’s instructions

- When it answers: 在第一页上面
- Its job: 查找资料
- Who it talks to and how to sound: 在跟学生对话要听起来有道理
- Facts it must use: 必须要有权威认证
- Rules it must follow: 骗人
- How to answer: 先说答案然后再说过程
