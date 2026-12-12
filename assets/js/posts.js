/* 文章清单：新增文章时在数组最前面加一条即可 */
window.SITE_POSTS = [
  {
    title: "把 Android 游戏搬进 Linux 掌机：一次 Miyoo Flip 移植的完整流水线",
    url: "posts/miyoo-flip-android-port.html",
    date: "2026-12-12",
    read: 11,
    tags: ["Miyoo Flip", "移植", "PortMaster"],
    excerpt:
      "从拆包认引擎，到 IL2CPP 转 Mono、补 swappy、骗过 JNI、最后把触摸映射成摇杆——一台 RK3566 掌机跑起 APK 的完整流程，以及一路上那些会让人卡一整晚的坑。"
  },
  {
    title: "Kodi 19.4 跑在 RK3566 上：Mali GBM/GLES 与 RKMPP 硬解",
    url: "posts/kodi-rk3566.html",
    date: "2026-12-02",
    read: 8,
    tags: ["Kodi", "RK3566", "硬解"],
    excerpt:
      "为什么原厂固件自带的 Kodi 一播 1080p 就掉帧：从窗口系统换到 GBM、把渲染器指到 Mali 的 GLES、再让解码走 RKMPP，顺带把中文界面和手柄按键都收拾好。"
  },
  {
    title: "给掌机做一个浏览器：Qt WebEngine 的三个坑",
    url: "posts/miyoo-flip-browser.html",
    date: "2026-12-01",
    read: 7,
    tags: ["Qt", "WebEngine", "输入法"],
    excerpt:
      "在 640×480 的屏幕上塞一个现代浏览器，比想象中麻烦：没有窗口管理器、没有 IME、手柄也不是鼠标。记一次可用但慢的浏览器是怎么凑出来的。"
  },
  {
    title: "deskx：把 Android App 变成 Linux 桌面里的独立窗口",
    url: "posts/deskx.html",
    date: "2026-11-30",
    read: 6,
    tags: ["deskx", "Termux", "scrcpy"],
    excerpt:
      "与其忍受投屏里那一整块手机屏幕，不如只要一个窗口。Termux:X11 + XFCE 里跑 scrcpy 虚拟显示，再用脚本把每个 App 包成一个能双击的桌面条目。"
  }
];
