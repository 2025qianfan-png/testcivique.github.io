千帆协会网站 · 宫崎骏风格改版 v5 — 安装说明 / Notice d'installation
================================================================

解压后，先双击打开这个文件，不用传服务器就能看：
预览效果-直接打开.html （单个文件，图片都嵌在里面了，打开就是改完的样子）
⚠️ 预览里视频要联网读 YouTube；如果 YouTube 打不开，它会改读 mp4，
而 mp4 文件太大嵌不进去，传到服务器上就有了。

文件夹内容 / Contenu du dossier:
index.html 首页
index_style.css 样式（v5：整站从头重写，见下）
index_script.js 脚本（功能全部保留，视频修了一个 bug，见下）
images/hero-ghibli.jpg 网站封面漫画（2048×1152，桌面 hero）
images/hero-ghibli-mobile.jpg 手机版封面（1080×1350 竖版，手机自动换这张）
images/logo.png 协会 logo（透明底，页眉 + 首页卡片上都用它）
images/course-civic.jpg 公民考试课插画
images/course-francais.jpg 法语课插画
images/course-ia.jpg AI 课插画
images/course-chinois.jpg 中文课插画
images/dream-band.jpg 梦幻横幅：黄昏星空塞纳河 + 灯笼帆船（放口号的那一段）
videos/promo.mp4 宣传视频最终版 v10（114秒，已确认的版本）

安装 / Installation（重要：只传三个文件，封面和 logo 出不来）:
1. 把 index.html、index_style.css、index_script.js 替换掉网站上原来的三个文件
（文件名和 HTML 里的引用一致，不用改名。）
2. 把整个 images/ 文件夹一起传上去 —— ⚠️ 这一步不能少！
封面图、手机版图、logo、四张课程插画、梦幻横幅都在里面，只传三个代码文件的话，
封面和 logo 都出不来，看着就和原来一模一样。
3. 把 videos/promo.mp4 放到网站的 videos/ 文件夹
4. 网站上原来的 icons/ 文件夹不用动（新版 logo 改用 images/logo.png 了）

这次修好的视频 bug / Le bug vidéo corrigé:
之前视频只占左上角一小块，是因为 YouTube 的播放框默认只有 640×360，
而样式里从来没有写过让它撑满整个视频区。mp4 那条路一直是好的，
所以之前在有些地方看着正常，一到 YouTube 就缩在角落里。
v5 把 YouTube 播放框和 mp4 都钉死在整个视频框上（上下左右贴满），
还让 YouTube 一开始就按 100% 宽高建播放器。视频现在会完整铺满。

这次为什么叫“推倒重来” / Pourquoi tout refaire (v5):
之前 v1–v4 是在一层层往旧样式上贴补丁，越贴越像“旧站 + 装饰”，
看着还是生硬。v5 把样式文件整份删掉重写，整站按一个构思从头做：
整个网站是一场塞纳河上的梦，从清晨走到夜里。

构思 / Le concept: 整个网站是一场塞纳河上的梦，从清晨走到夜里
首页（清晨）：日出、铁塔、帆船出港，小女孩挥手，欢迎上船。
视频 + 为什么选择我们 + 四门课（白天）：天亮了，河面淡蓝，四门课是河上
的四条船，每条船一张大大的课堂插画，船帆上是课程名。
协会介绍 + 法律信息：天色渐晚，内容收尾。
梦幻横幅（黄昏）：灯笼亮起，星星出来，口号写在星空下。
页脚（夜里）：深蓝夜空 + 星星，logo 和联系方式，像船靠岸了。

具体做法 / Comment c'est fait:
- 一整片连着的天空：整个页面背景从粉金（清晨）慢慢变成淡蓝（白天）、
再到深蓝（黄昏），板块之间用波浪和云来接，没有硬生生的直线分界。
- 卡片像剪下来的画纸：边角不规则、微微倾斜、有远有近，鼠标放上去会
轻轻回正、浮起来；每条“船”悬停时泛起自己颜色的光；手机上自动回正。
- 标题是手写体，下面一道手绘的红线，像宣传视频里的标题一样；
标题两边有小星星 ✦。
- 视频像一张贴在相册里的照片：白边相框；滚动时变成右下角小窗继续播。
- 花瓣慢慢落、星星慢慢闪、太阳的光慢慢呼吸、云慢慢飘，动的东西都很慢；
首页和横幅的画还会极慢地左右移动，像在呼吸。
- 页脚是星空：深蓝底上有淡淡的星星。
- 导航栏是毛玻璃，滚动时一直能点到课程和联系方式。
- logo 在页眉、首页卡片、页脚都有，像是那条船带着你走完全程。
- 颜色一处都没动：藏青、蓝、橙、绿、红，全部沿用原来的色板。
- 视频两种方法：先读 YouTube（https://youtu.be/SD0Wb4K7PQU），
成功就正常播；YouTube 打不开、或者视频不让嵌，才读文件夹里的
videos/promo.mp4（v10 最终版）。同一个播放条：点视频任意处播放/
暂停、进度条可快进、静音按钮。
- 文字、板块顺序（首页 → 视频 → 为什么选择我们 → 课程 → 协会介绍 →
法律信息 → 口号横幅 → 页脚）、双语切换（FR/中文）、弹窗、页脚联系方式，
全部保留，一个功能都没少。

À vérifier après la mise en ligne: le hero s'affiche bien en grand, le logo
est visible en haut et sur la carte du hero, la vidéo YouTube remplit tout le
cadre (et pas seulement un coin), les quatre cartes de formation ont leur
illustration, et le bouton FR/中文 fonctionne.
