import 'dotenv/config';
import { MemoryClient } from 'mem0ai';

const USER_ID = "mem0_test_user"; // 用户
const RUN_ID = "mem0_test_session"; // 会话
const AGENT_ID = "mem0_test_agent"; // 助手

function log(title, data) {
  console.log(`\n=== ${title} ===`);
  console.log(typeof data === 'string' ? data : JSON.stringify(data, null, 2));
}

async  function addUesrMemory(client) {
  const messages = [
    { role: "user", content: "我叫小明， 住在杭州， 平时喜欢骑行和摄影。"},
    { role: "assistant", content: "好的， 已记住你的姓名、城市和爱好。"}
  ]
  const added = await client.add(messages, {
    userId: USER_ID
  });
  log("用户记忆 - add", added);
}

async function addSessionMemory(client) {
  const messages = [
    { role: "user", content: "这次聊天先帮我把季度总结的大纲列出来， 重点写Q1的项目复盘。" },
    { role: "assistant", content: "明白， 我们先围绕 Q1 项目复盘整理季度总结大纲。" }
  ]
  const added = await client.add(messages, {
    userId: USER_ID,
    sessionId: RUN_ID
  });
  log("会话记忆 - add", added);
}

async function addAgentMemory(client) {
  const messages = [
    { role: 'user', content: '你现在是旅行规划助手， 回答时多给具体建议和备选方案。'},
    { role: 'assistant', content: "好的， 我会以旅行规划助手的身份， 提供具体建议和备选方案。" }
  ];

  const added = await client.add(messages, {
    agentId: AGENT_ID
  });

  log("Agent 记忆 - add", added);
}

async function searchAgentMemory(client) {
  const searched = await client.search("这个Agent 的角色和回答方式", {
    filters: { agent_id: AGENT_ID },
    topK: 5
  })
  log('Agent 记忆 - search', searched.results?.map(m => m.memory) ?? []);
  const listed = await client.getAll({
    filters: {
      agent_id: AGENT_ID
    },
    pageSize: 5
  });
  log('Agent 记忆 - getAll', listed.results?.map(m => m.memory)??[]);
}

async function main() {
  const client = new MemoryClient({
    apiKey: process.env.MEM0_API_KEY,
  });
  const action = process.argv[2] ?? "add";

  if (action === "add") {
    // await addUesrMemory(client);
    // await addSessionMemory(client);
    // await addAgentMemory(client);
  }

  if (action === "search") {
    await searchAgentMemory(client);
  }
}

main()