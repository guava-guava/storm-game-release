import{c as n}from"./create-home-bkd8nDq9.js";import{u as t}from"./encrypted-content-v55IFoQr.js";import"./index-BD9zo6D-.js";import"./terminal-CLrL6lbn.js";const o="阿德勒的主页",a=[{id:"computer",name:"电脑",file:"desktop-computer.png",x:16,y:16,href:"#/mini-logic"},{id:"tree",name:"圣诞树",file:"christmas-tree.png",x:76,y:22,href:"#/adler-blog?space=tree"},{id:"spaceship",name:"飞船",file:"spaceship.png",x:30,y:72,href:"#/adler-blog?space=spaceship"},{id:"dog",name:"小狗",file:"dog.png",x:80,y:78,href:"#/adler-diary"}],r="这个空间还在准备中。",c="返回阿德勒的主页",l={title:"COMMAND LINE",welcome:`ADLER OS [Version 0.1]
输入 help 查看命令。`,prompt:"C:\\user_adler >",inputLabel:"输入命令",submit:"确认"},s="adler-blog",i={title:o,objects:a,placeholder:r,back:c,terminal:l,route:s},d=`{
  "commands": {
    "help": "help             查看命令\\nls / dir         列出文件\\npwd              当前目录\\ncat about.txt    读取文件\\nwhoami           当前用户\\necho <text>      输出文字\\ndate             本地日期与时间\\nclear / cls      清空屏幕",
    "ls": "about.txt\\ncomputer/\\ntree/\\nspaceship/\\ndog/",
    "dir": "about.txt\\ncomputer/\\ntree/\\nspaceship/\\ndog/",
    "pwd": "C:\\\\user_adler",
    "whoami": "adler",
    "cat about.txt": "这是阿德勒自己的地方。"
  },
  "dynamic": {
    "echo": {
      "action": "echo"
    },
    "date": {
      "action": "date"
    },
    "clear": {
      "action": "clear"
    },
    "cls": {
      "action": "clear"
    }
  },
  "unknown": "找不到命令：{command}",
  "missingFile": "找不到文件：{file}"
}
`,g=n(i,d,async e=>e.includes(" ")||!await t("adler-secret",e)?!1:(document.querySelector(".adler-home")&&(location.hash="/adler-secret"),!0));export{g as default};
