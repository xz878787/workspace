import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
    rules:{
      //级别 2=error 1=warn警告  0 关闭
      "no-var":2,//关闭var
      "no-console":1,//console警告，开发时使用，上线后不用
      "quotes":["error","double"],//要求使用双引号 "
      "semi":["error","always"],//  ;
      "indent":["error",2]//缩进2个空格
    }
  },
  pluginReact.configs.flat.recommended,
]);
