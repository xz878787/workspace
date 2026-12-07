import "dotenv/config";
import WebSocket from "ws";// tencent 流式tts ws 协议
import crypto from "node:crypto"; // 加密
import fs from "node:fs";

const SECRET_ID = process.env.SECRET_ID;
const SECRET_KEY = process.env.SECRET_KEY;
const APP_ID = process.env.APP_ID;

const VOICE_TYPE = 101001;
const OUTPUT_FILE = "output3.mp3";
const TEXT_INTERVAL_MS = 3000;


const TEXTS = [
  "傍晚我还在为晚霞开心",
  "突然电话响起：系统崩了",
  "我心里一沉冲回办公室",
  "好在大家一起排查后终于恢复",
  "我长长松了口气"
];
// 等待指定时间 await sleep(1000);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// 文档
function buildWsUrl() {
  const now = Math.floor(Date.now() / 1000); // 当前时间秒数向下取整
  const sessionId = `session_${now}_${Math.random().toString(36).slice(2)}`;
  const params = {
    Action: "TextToStreamAudioWSv2", // 文本到流式声音 基于WebSocket 协议
    AppId: parseInt(APP_ID),
    Codec: "mp3",
    Expired: now + 3600,
    SampleRate: 16000, // 采样率 16kHz 16000Hz
    SecretId: SECRET_ID,
    SessionId: sessionId,
    Speed: 0,
    Timestamp: now,
    VoiceType: VOICE_TYPE,
    Volume: 5,
  }
  const sortedKeys = Object.keys(params).sort();
  // url params ?a=1&b=2
  const signStr = sortedKeys.map((k) => `${k}=${params[k]}`).join("&");
  const rawStr = `GETtts.cloud.tencent.com/stream_wsv2?${signStr}`;
  const signature = crypto
    .createHmac("sha1", SECRET_KEY)
    .update(rawStr)
    .digest("base64");
  // ?a=1&b=2
  const searchParams = new URLSearchParams({
    ...params,
    Signature: signature,
  });
  return {
    sessionId,
    url: `wss://tts.cloud.tencent.com/stream_wsv2?${searchParams.toString()}`
  }
}

function streamTTS() {
  if (!SECRET_ID || !SECRET_KEY || !APP_ID) {
    throw new Error("请先在 .env 文件中配置 SECRET_ID, SECRET_KEY, APP_ID");
  }
  const { url, sessionId } = buildWsUrl();
  const ws = new WebSocket(url);  // 连接 ws 服务器
  const writeStream = fs.createWriteStream(OUTPUT_FILE, { flags: "w" });
  let totalBytes = 0;
  let closed = false;
  let sent = false;

  const closeAll= () => {}
  ws.on("open", () => {
    console.log("[连接] WebSocket 已建立, 等待服务器就绪...");
  });
  // 有消息了
  ws.on("message", async (data, isBinary) => {
    if (isBinary) {
      writeStream.write(data);
      totalBytes += data.length;
      return;
    }
    // 发送完了， 消息， 报错
    try {
      const msg = JSON.parse(data.toString());
      console.log("【消息】", JSON.stringify(msg));
      // 服务端就绪、可以发文本了
      if (msg.ready === 1 && !sent) {
        sent = true;
      }
      if (msg.code && msg.code !== 0) {
        console.log(`【错误】 code=${msg.code}, message=${msg.message}`);
      } else if (msg.final === 1) {
        console.log('[完成] 合成结束');
      }
    } catch(e) {
      console.error("[解析错误]", e.message);
    }
  })
}

streamTTS();