{
  const words = {
    en: {
      navWorlds: "Game worlds", navInstall: "How to install",
      title: "Sit still together and watch a world grow",
      lead: "BrainConnext is a set of 43 meditation game worlds for children, families and classrooms.",
      get: "Download for Mac", version: "Version", beta: "preview",
      needs: "Mac with Apple silicon (M1 or later), macOS 15 or later",
      notMac: "BrainConnext runs on Mac only. Open this page on a Mac to install it.",
      waysTitle: "You can start without a headband",
      simT: "Simulation", simP: "Uses brain waves made up by the program. Good for trying the games and rehearsing an activity. The results are not the player's own. 1–6 players.",
      camT: "Your Mac's camera", camP: "The camera sees how still each person sits, for 1–30 people at once. Pictures are read on your Mac and discarded at once, never saved or sent.",
      eegT: "EEG headbands", eegP: "Muse 2, Muse S (not Athena), Muse 2016 and BrainCo Zentopia CL1A, for up to 6 people. This part is still being tested.",
      playTitle: "Close your eyes, breathe, then see what you made together",
      playP: "This picture is from the game Nine Lotus Flowers. You can show the game on a separate TV without children's names. Each person gets a summary at the end of a round.",
      worldsTitle: "43 worlds of adventure, art, music and kindness",
      g1: "Lotus of the Heart", g2: "Panda River Journey", g3: "Brainwave Painter", g4: "Firefly Forest", g5: "Peaceful Snow Globe", g6: "Tree of Life", g7: "Balloon Festival", g8: "Forest Sound Creator",
      artNote: "These pictures are the games' cover art.",
      insTitle: "Install on your Mac",
      ins1: "Download the file and double-click it to open.",
      ins2: "Drag BrainConnext into the Applications folder.",
      ins3: "Open the program. The first time, macOS warns that it could not verify it. Click Done.",
      ins4: "Go to System Settings → Privacy & Security, scroll down to BrainConnext and click Open Anyway.",
      insWhy: "You see this warning because the preview is not yet notarized by Apple. You only do this once, and you do not need to turn off your Mac's protection.",
      shaT: "Check the file with SHA-256",
      privT: "Children's data stays on your Mac",
      priv1: "Session history is stored encrypted on your Mac, and the teacher's passphrase is needed to open it. There are no ads.",
      priv2: "The AI helper, AI voice guide, AI pictures and cloud backup send data off your Mac. They work only after a teacher enters their own key or account.",
      priv3: "Game scores are rough estimates for practice. They are not a medical diagnosis or a measure of intelligence or depth of meditation.",
      foot: "Muse and BrainCo are trademarks of their respective owners.",
    },
    zh: {
      navWorlds: "游戏世界", navInstall: "安装方法",
      title: "一起静静坐着，看世界慢慢生长",
      lead: "BrainConnext 是一套静坐游戏，有 43 个世界，适合孩子、家庭和课堂。",
      get: "下载 Mac 版", version: "版本", beta: "测试版",
      needs: "需要 Apple 芯片的 Mac（M1 或更新），macOS 15 或更高版本",
      notMac: "BrainConnext 只能在 Mac 上运行。请在 Mac 上打开本页进行安装。",
      waysTitle: "没有头环也可以开始",
      simT: "模拟体验", simP: "使用程序生成的脑波，适合试玩和活动前的排练。结果并不代表玩家本人。支持 1–6 人。",
      camT: "Mac 的摄像头", camP: "摄像头观察每个人坐得有多安稳，可同时 1–30 人。画面只在本机读取并立即丢弃，不保存也不发送。",
      eegT: "脑电头环", eegP: "Muse 2、Muse S（不含 Athena）、Muse 2016 和 BrainCo Zentopia CL1A，最多 6 人。这部分仍在测试中。",
      playTitle: "闭上眼睛，慢慢呼吸，再看看大家一起创造了什么",
      playP: "这张图来自游戏“九朵莲花”。游戏可以显示在另一台电视上，不会出现孩子的名字。每一轮结束后，每个人都有自己的小结。",
      worldsTitle: "43 个世界：冒险、艺术、音乐与善意",
      g1: "心灵莲花", g2: "熊猫过河", g3: "脑波绘画", g4: "萤火虫森林", g5: "宁静水晶球", g6: "心灵能量树", g7: "热气球比赛", g8: "森林之声",
      artNote: "以上图片为各游戏的封面图。",
      insTitle: "在 Mac 上安装",
      ins1: "下载文件，然后双击打开。",
      ins2: "把 BrainConnext 拖到“应用程序”文件夹。",
      ins3: "打开程序。第一次打开时，macOS 会提示无法验证，请点“完成”。",
      ins4: "前往 系统设置 → 隐私与安全性，向下找到 BrainConnext，点“仍要打开”。",
      insWhy: "出现提示是因为测试版还没有通过 Apple 的公证。只需操作一次，也不必关闭 Mac 的安全保护。",
      shaT: "用 SHA-256 核对文件",
      privT: "孩子的数据留在您的 Mac 上",
      priv1: "活动记录加密保存在 Mac 上，需要老师的密码才能查看。没有广告。",
      priv2: "AI 助手、AI 语音引导、AI 图片和云端备份会把数据发送到 Mac 之外，只有在老师填入自己的密钥或账户后才能使用。",
      priv3: "游戏分数只是练习用的粗略估计，不是医学诊断，也不衡量智力或静坐的深浅。",
      foot: "Muse 和 BrainCo 是其各自所有者的商标。",
    },
  };
  const spots = [...document.querySelectorAll("[data-t]")];
  words.th = Object.fromEntries(spots.map((e) => [e.dataset.t, e.textContent]));
  const show = (lang) => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    for (const e of spots) e.textContent = words[lang][e.dataset.t];
    for (const b of document.querySelectorAll("[data-lang]")) b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  };
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch {}
  const asked = new URLSearchParams(location.search).get("lang");
  const device = navigator.language.slice(0, 2).toLowerCase();
  show([asked, saved, device].find((l) => Object.hasOwn(words, l ?? "")) ?? "en");
  for (const b of document.querySelectorAll("[data-lang]"))
    b.addEventListener("click", () => {
      show(b.dataset.lang);
      try { localStorage.setItem("lang", b.dataset.lang); } catch {}
    });
  // iPads report themselves as Macs, but have a touch screen.
  const mac = /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints < 2;
  document.querySelector(".notmac").hidden = mac;
}
