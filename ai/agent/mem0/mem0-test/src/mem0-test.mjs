import 'dotenv/config';
import { MemoryClient } from 'mem0ai';
// 用户ID 
const USER_ID = 'demo-user';

function log(title, data) {
  console.log(`\n=== ${title} ===`);
  console.log(typeof data === 'string' ? data : JSON.stringify(data, null, 2));
}

async function main() {
  const client = new MemoryClient({ apiKey: process.env.MEM0_API_KEY });

  // const conversation = [
  //   { role: 'user', content: '我是素食主义者，而且对坚果过敏。'},
  //   { role: 'assistant', content: '好的，我会记住你的饮食偏好。'},
  //   { role: 'user', content: '我住在北京， 平时喜欢跑步。'},
  //   { role: 'assistant', content: '已记录：北京、爱好跑步。'},
  // ];
  // const added = await client.add(conversation, { userId: USER_ID });
  // log('当前记忆', added);

  // const searchResult = await client.search('用户的饮食限制是什么？中文回答', {
  //   filters: { user_id: USER_ID},
  //   topK: 5
  // });
  // log('搜索记忆', searchResult);

  const allMemories = await client.getAll({
    filters: { user_id: USER_ID },
    pageSize: 10
  });
  log('所有记忆', allMemories);

  // const firstMemory = allMemories.results?.[0]??formatSearchResult.results?.[0];
  // if (firstMemory?.id) {
  //   const memory = await client.get(firstMemory.id);
  //   log('第一个记忆', memory);

  //   // const updated = await client.update(firstMemory.id, {
  //   //   text: `${memory.memory ?? firstMemory.memory} (已通过示例脚本跟新)`
  //   // });
  //   // log('更新记忆', updated);
  //   // 获取记忆变更历史
  //   const history = await client.history(firstMemory.id);
  //   log('记忆变更历史', history);
  // }

  if (process.argv.includes('--cleanup')) {
    const deleted = await client.deleteAll({ userId: USER_ID});
    log('清理测试数据', deleted);
  } else {
    console.log(`\n 提示：node src/mem0-test.mjs --cleanup  运行 移除所有记忆`)
  }
}

main()