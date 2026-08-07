# Agent Sidecar

一个面向 Computer Use Agent 的途中指点浮窗原型。用户不必完全接管任务，就能随时暂停、纠正下一步操作，或要求 Agent 在高风险动作前停下。

## 功能

- 展示当前任务、应用和执行进度
- 通过自然语言发送途中指点
- 快捷暂停、提交前停下、临时人工接管
- 展示 Agent 根据指点更新后的计划
- 支持对接宿主 Agent 的消息接口

## 运行

直接用浏览器打开 `index.html`，不需要安装依赖或启动服务器。

## 接入 Agent

默认演示会把指点追加到窗口中。实际接入时，在 `src/app.js` 中替换 `sendInstruction()`：

```js
async function sendInstruction(message) {
  await yourAgentApi.steer({ message });
}
```

在支持 `window.openai.sendFollowUpMessage` 的宿主环境里，原型会优先调用该接口。

## 项目结构

```text
agent-sidecar/
├── index.html       # 对话窗结构
├── src/
│   ├── app.js       # 指点、暂停和继续逻辑
│   └── styles.css   # 浮窗样式与明暗主题
└── README.md
```

## 状态

这是一个可交互的前端原型，尚未包含真实的 Computer Use 执行后端、身份验证或任务持久化。

