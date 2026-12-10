千帆协会网站 · 宫崎骏风格改版 v7 — 安装说明 / Notice d'installation
================================================================

解压后，先双击打开这个文件，不用传服务器就能看：
预览效果-直接打开.html （单个文件，图片都嵌在里面了，打开就是改完的样子）
⚠️ 预览里视频要联网读 YouTube；如果 YouTube 打不开，它会改读 mp4，
而 mp4 文件太大嵌不进去，传到服务器上就有了。

文件夹内容 / Contenu du dossier:
index.html 首页
index_style.css 样式（v7：整站重写 + 手绘元素 + 汉堡菜单 + 全部按钮手绘化）
index_script.js 脚本（功能全部保留，视频修了一个 bug，见下）
images/hero-ghibli.jpg 网站封面漫画（2048×1152，桌面 hero）
images/hero-ghibli-mobile.jpg 手机版封面（1080×1350 竖版，手机自动换这张）
images/logo.png 协会 logo（透明底，页眉 + 首页卡片上都用它）
images/course-civic.jpg 公民考试课插画
images/course-francais.jpg 法语课插画
images/course-ia.jpg AI 课插画
images/course-chinois.jpg 中文课插画
images/dream-band.jpg 梦幻横幅：黄昏星空塞纳河 + 灯笼帆船（放口号的那一段）
images/ui/btn-navy.jpg 手绘水彩按钮 · 藏青（主按钮、公民课按钮、语言切换、导航当前页、视频按钮、弹窗按钮）
images/ui/btn-orange.jpg 手绘水彩按钮 · 橙色（法语课按钮）
images/ui/btn-green.jpg 手绘水彩按钮 · 绿色（AI 课按钮）
images/ui/btn-red.jpg 手绘水彩按钮 · 红色（中文课按钮）
images/ui/btn-cream.jpg 手绘水彩按钮 · 奶油色（“联系我们”按钮、汉堡菜单、价值标签）
images/ui/btn-sky.jpg 手绘水彩按钮 · 淡蓝（板块小标签）
images/ui/btn-pink.jpg 手绘水彩按钮 · 粉色（价值标签，一隔一个）
images/ui/btn-gold.jpg 手绘水彩按钮 · 金色（首页小标签）
images/ui/med-civic.jpg 手绘圆形徽章 · 红裙小女孩举法国国旗在市政厅前（公民课图标）
images/ui/med-francais.jpg 手绘圆形徽章 · 红裙小女孩在咖啡馆挥手，铁塔在后（法语课图标）
images/ui/med-ia.jpg 手绘圆形徽章 · 红裙小女孩和小机器人在森林里读书（AI 课图标）
images/ui/med-chinois.jpg 手绘圆形徽章 · 红裙小女孩在红灯笼下读书（中文课图标）
images/ui/med-asso.jpg 手绘圆形徽章 · 金色印章，中间是红白蓝小帆船（协会介绍图标）
images/ui/med-cours.jpg 手绘圆形徽章 · 小女孩在小黑板前举手（实践课程图标）
images/ui/med-groupe.jpg 手绘圆形徽章 · 五个背着书包的孩子大笑（小班课图标）
images/ui/med-prof.jpg 手绘圆形徽章 · 抱着书的年轻女老师（师资图标）
images/ui/orn-boat.png 手绘小帆船（主按钮左边的小图标，透明底）
images/ui/orn-star.png 手绘金色小星星（“联系我们”按钮左边的小图标，透明底）
images/ui/orn-flower.png 手绘樱花小枝（弹窗右上角，透明底）
images/ui/decor-sun.png 手绘太阳（首页右上角，透明底）
images/ui/decor-boat.png 手绘帆船（首页右下角水面上，透明底，轻轻摇）
images/ui/decor-lantern.png 手绘红灯笼（口号横幅两边，透明底，微微发光）
videos/promo.mp4 宣传视频最终版 v10（114秒，已确认的版本）

安装 / Installation（重要：只传三个文件，封面和 logo 出不来）:
1. 把 index.html、index_style.css、index_script.js 替换掉网站上原来的三个文件
（文件名和 HTML 里的引用一致，不用改名。）
2. 把整个 images/ 文件夹一起传上去 —— ⚠️ 这一步不能少！
封面图、手机版图、logo、四张课程插画、梦幻横幅、手绘按钮和徽章都在里面，
只传三个代码文件的话，封面、logo 和新元素都出不来。
3. 把 videos/promo.mp4 放到网站的 videos/ 文件夹
4. 网站上原来的 icons/ 文件夹不用动（新版 logo 改用 images/logo.png 了）

这次修好的视频 bug / Le bug vidéo corrigé (v5):
之前视频只占左上角一小块，是因为 YouTube 的播放框默认只有 640×360，
而样式里从来没有写过让它撑满整个视频区。mp4 那条路一直是好的，
所以之前在有些地方看着正常，一到 YouTube 就缩在角落里。
v5 把 YouTube 播放框和 mp4 都钉死在整个视频框上（上下左右贴满），
还让 YouTube 一开始就按 100% 宽高建播放器。视频现在会完整铺满。

这次新加的手绘元素 / Les éléments peints (v6-v7，成套生成）:
按钮、徽章、装饰都是按同一个宫崎骏水彩风格一起画的，配套的：
- 手绘水彩按钮（藏青 / 橙 / 绿 / 红 / 奶油 / 淡蓝 / 粉 / 金）：按钮上的字
还是真文字，中法双语切换照常工作，只是底色换成了手绘的水彩块，
边缘是不规则的笔触。
- 八个手绘圆形徽章（v7 新版）：四门课的图标和“为什么选择我们”的四个
图标，不再是通用符号，换成了画出来的小场景，主角都是同一个红裙子
小女孩（和首页封面上的小女孩是同一个人），还有帆船、灯笼、铁塔这些
协会自己的元素：市政厅前举法国国旗、咖啡馆挥手、小机器人一起读书、
红灯笼下读书、金色印章里的帆船、黑板前举手、五个孩子大笑、年轻老师。
- 首页右上角是手绘的太阳，右下角水面上有一条手绘小帆船轻轻摇；
口号横幅两边各挂了一盏手绘红灯笼，微微发光。
- 手机上：帆船变小，灯笼藏起来，不挡字。

所有的按钮都是手绘风 / Tous les boutons sont peints (v7):
不只是四个课程按钮，站里每一个能点的东西都换成了手绘底：
主按钮（藏青水彩 + 左边一艘小帆船）、“联系我们”按钮（奶油色水彩 +
左边一颗金色小星星）、语言切换 FR/中文（选中态是藏青水彩）、
导航当前页（藏青水彩）、汉堡菜单（奶油色水彩）、视频的播放/静音/
返回/关闭按钮和中间的大播放键（藏青水彩）、弹窗的“关闭”按钮
（藏青水彩）；板块小标签是淡蓝水彩，首页小标签是金色水彩，
价值小标签是奶油色和粉色一隔一个；弹窗右上角还有一枝手绘樱花。
按钮上的字还是真文字，双语切换、跳转、播放，功能一个没变。

手机版汉堡菜单 / Menu hamburger (mobile, v6):
手机上导航不再是一长串链接占地方：右上角只有一个汉堡按钮（三条横线），
点一下展开菜单（首页 / 为什么选择我们 / 课程 / 协会介绍 / 联系方式），
再点一下、或者点了一个链接、或者转回电脑宽度，菜单就收起来，按钮变回
三条横线。电脑版完全不变，还是原来那一排导航。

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
illustration et leur médaille peinte, les boutons ont leur fond aquarelle,
sur mobile le menu hamburger s'ouvre et se referme, et le bouton FR/中文
fonctionne.
