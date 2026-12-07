import {
    getCompletion
}from'./completion.mjs'

// function sleep(ms) {
//     return new Promise(resolve => {
//         setTimeout(() => {resolve();},
//           ms);
//     });
// }
//allow function
// 参数只有一句代码， 并且是返回值{}


const sleep= ms =>
    new Promise(resolve=>setTimeout(resolve,ms))

const main = async () => {
    // console.log('---------');
    // await sleep(2000);
    // console.log('---------');
    // const prompt=`
    // 将以下中文翻译为西班牙语:
    // \`\`\`您好，我想订购一个搅拌机\`\`\`
    // `
    // 语气的转换 书面 口语化一些
// const prompt=`
//     将以下文本分别翻译为中文、英文和西班牙语:
//     \`\`\`您好，我想订购一个搅拌机\`\`\`
//     `
// const prompt=`
// 请将以下文本翻译成中文， 分别展示正式与非正式两种语气:
// \`\`\`Would you like to order a pillow?\`\`\`
// `
const user_messages = [
    "La performance du système est plus lente que d'habitude.",  // System performance is slower than normal         
    "Mi monitor tiene píxeles que no se iluminan.",              // My monitor has pixels that are not lighting
    "Il mio mouse non funziona",                                 // My mouse is not working
    "Mój klawisz Ctrl jest zepsuty",                             // My keyboard has a broken control key
    "我的屏幕在闪烁"                                             // My screen is flashing
    ];
    for(let message of user_messages){
        await sleep(2000);
        const prompt=`
       告诉我以下文本是什么语种，直接输出语种，
       如法语。无需输出标点符号
       \`\`\`${message}\`\`\`
        `
        const result =await getCompletion(prompt);
        console.log(result,"\n");
        const prompt2=`
       将以下消息分别翻译成英文和中文， 并写成
       中文翻译：xxx
       英文翻译：xxx
       的格式
       \`\`\`${message}\`\`\`
        `
        const result2 =await getCompletion(prompt2);
        console.log(result2,"\n==========");

    }
//通用的翻译器
// const result =await getCompletion(prompt);
// console.log(result);
}
main();