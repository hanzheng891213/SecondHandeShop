/**
 * 模拟数据 — 云开发未配置时用于开发调试
 * 覆盖所有业务板块，确保每个页面都有数据可以渲染
 */
import type {
  Product, FeedPost, Comment,
  Conversation, Message, Notification,
  UserProfile, CreditRecord
} from '@/types'

// ========== 工具函数 ==========

let _idCounter = 0
function uid(prefix = 'mock'): string {
  return `${prefix}_${++_idCounter}_${Date.now()}`
}

function daysAgo(n: number): number {
  return Date.now() - n * 86400000
}
function hoursAgo(n: number): number {
  return Date.now() - n * 3600000
}

function img(seed: string, w = 400, h = 400): string {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`
}

export function mockPaginated<T>(list: T[], page: number, pageSize: number) {
  const start = (page - 1) * pageSize
  return {
    list: list.slice(start, start + pageSize),
    total: list.length,
    page,
    pageSize,
    hasMore: start + pageSize < list.length
  }
}

// ========== 用户 ==========

/** 模拟账号密码登录 — 凭据从 .env 读取，仅开发环境生效 */
const mockEmail = import.meta.env.VITE_MOCK_ACCOUNT_EMAIL
const mockPassword = import.meta.env.VITE_MOCK_ACCOUNT_PASSWORD

export const mockAccounts: Record<string, { password: string; user: UserProfile }> = {}
if (mockEmail && mockPassword) {
  mockAccounts[mockEmail] = { password: mockPassword, user: null as unknown as UserProfile }
}

export const mockUser: UserProfile = {
  _id: 'dev_user_001',
  openid: 'dev_openid',
  nickname: '校园小助手',
  avatar: img('avatar', 200, 200),
  gender: 'male',
  phone: '138****5678',
  university: '清华大学',
  campus: '主校区',
  creditScore: 98,
  verified: true,
  verificationStatus: 'approved',
  createdAt: daysAgo(120),
  updatedAt: daysAgo(1)
}

// 绑定测试账号到 mockUser
if (mockEmail && mockAccounts[mockEmail]) {
  mockAccounts[mockEmail].user = mockUser
}

// ========== 商品 ==========

const now = Date.now()

export const mockProducts: Product[] = [
  {
    _id: uid('prod'), sellerId: 'dev_user_001', sellerName: '校园小助手',
    sellerAvatar: img('avatar', 200, 200),
    title: '高等数学（第七版）上下册 9成新',
    description: '只用了一学期，基本没有划痕，附赠笔记',
    price: 25, originalPrice: 58, category: 'book', condition: 'like_new',
    images: [img('math1'), img('math2'), img('math3')],
    meetupLocation: { name: '图书馆门口', address: '主校区图书馆', latitude: 39.99, longitude: 116.33 },
    status: 'published', viewCount: 328, likeCount: 45, createdAt: daysAgo(3), updatedAt: daysAgo(3)
  },
  {
    _id: uid('prod'), sellerId: 'dev_user_002', sellerName: '数码控',
    sellerAvatar: img('av2', 200, 200),
    title: 'iPad Pro 2022 11寸 128G WiFi版',
    description: '考研结束出，一直戴壳贴膜使用，无划痕无维修，箱说全',
    price: 4200, originalPrice: 6799, category: 'electronics', condition: 'good',
    images: [img('ipad1'), img('ipad2'), img('ipad3')],
    meetupLocation: { name: '二食堂', address: '学生二食堂一楼', latitude: 39.99, longitude: 116.32 },
    status: 'published', viewCount: 891, likeCount: 126, createdAt: daysAgo(1), updatedAt: daysAgo(1)
  },
  {
    _id: uid('prod'), sellerId: 'dev_user_003', sellerName: '运动达人',
    sellerAvatar: img('av3', 200, 200),
    title: '九成新尤尼克斯羽毛球拍 纳米系列',
    description: '只用过几次，手感很好，送一个羽毛球包',
    price: 280, originalPrice: 520, category: 'sports', condition: 'like_new',
    images: [img('badminton1'), img('badminton2')],
    meetupLocation: { name: '体育馆', address: '综合体育馆北门', latitude: 39.99, longitude: 116.33 },
    status: 'published', viewCount: 156, likeCount: 32, createdAt: daysAgo(5), updatedAt: daysAgo(5)
  },
  {
    _id: uid('prod'), sellerId: 'dev_user_004', sellerName: '文艺青年',
    sellerAvatar: img('av4', 200, 200),
    title: '全新未拆封 村上春树《挪威的森林》精装版',
    description: '朋友送的，已经有了一本所以出掉',
    price: 18, originalPrice: 36, category: 'book', condition: 'brand_new',
    images: [img('book1'), img('book2')],
    status: 'published', viewCount: 89, likeCount: 15, createdAt: daysAgo(2), updatedAt: daysAgo(2)
  },
  {
    _id: uid('prod'), sellerId: 'dev_user_005', sellerName: '爱美女孩',
    sellerAvatar: img('av5', 200, 200),
    title: 'SK-II 神仙水 230ml 全新未拆',
    description: '免税店多买了一瓶，日期新鲜到2027年',
    price: 680, originalPrice: 990, category: 'beauty', condition: 'brand_new',
    images: [img('sk2-1'), img('sk2-2'), img('sk2-3')],
    meetupLocation: { name: '南门快递站', address: '南门菜鸟驿站旁', latitude: 39.98, longitude: 116.33 },
    status: 'published', viewCount: 567, likeCount: 89, createdAt: daysAgo(1), updatedAt: daysAgo(1)
  },
  {
    _id: uid('prod'), sellerId: 'dev_user_006', sellerName: '极客宅',
    sellerAvatar: img('av6', 200, 200),
    title: '机械键盘 IKBC C87 樱桃青轴',
    description: '换了无线键盘故出，轴体完好无连击，键帽轻微打油',
    price: 120, originalPrice: 349, category: 'electronics', condition: 'fair',
    images: [img('kb1'), img('kb2')],
    meetupLocation: { name: '致远楼', address: '致远楼一楼大厅', latitude: 39.99, longitude: 116.32 },
    status: 'published', viewCount: 210, likeCount: 28, createdAt: daysAgo(7), updatedAt: daysAgo(7)
  },
  {
    _id: uid('prod'), sellerId: 'dev_user_007', sellerName: '时尚达人',
    sellerAvatar: img('av7', 200, 200),
    title: 'HM 羽绒服 男款 L码 黑色 仅穿一季',
    description: '去年买的，今年瘦了穿不了，洗干净了',
    price: 150, originalPrice: 499, category: 'clothing', condition: 'good',
    images: [img('coat1'), img('coat2'), img('coat3')],
    meetupLocation: { name: '一食堂', address: '学生一食堂门口', latitude: 39.99, longitude: 116.33 },
    status: 'published', viewCount: 178, likeCount: 22, createdAt: daysAgo(10), updatedAt: daysAgo(10)
  },
  {
    _id: uid('prod'), sellerId: 'dev_user_008', sellerName: '寝室好物',
    sellerAvatar: img('av8', 200, 200),
    title: '折叠桌 床上书桌 带散热风扇',
    description: '毕业清仓，桌面有点划痕但不影响使用',
    price: 35, originalPrice: 89, category: 'furniture', condition: 'fair',
    images: [img('desk1'), img('desk2')],
    meetupLocation: { name: '北门', address: '北门保安亭旁', latitude: 40.00, longitude: 116.33 },
    status: 'published', viewCount: 445, likeCount: 67, createdAt: daysAgo(4), updatedAt: daysAgo(4)
  },
  {
    _id: uid('prod'), sellerId: 'dev_user_001', sellerName: '校园小助手',
    sellerAvatar: img('avatar', 200, 200),
    title: '四六级真题集 2024版 含听力光盘',
    description: '已过六级，真题册几乎全新无笔迹',
    price: 15, originalPrice: 45, category: 'book', condition: 'like_new',
    images: [img('cet1'), img('cet2')],
    meetupLocation: { name: '教学楼A', address: 'A座一楼自习区', latitude: 39.99, longitude: 116.33 },
    status: 'published', viewCount: 512, likeCount: 78, createdAt: daysAgo(2), updatedAt: daysAgo(2)
  },
  {
    _id: uid('prod'), sellerId: 'dev_user_003', sellerName: '运动达人',
    sellerAvatar: img('av3', 200, 200),
    title: '健身哑铃一对 可调节 5-15kg',
    description: '毕业出，成色一般但功能完好',
    price: 80, originalPrice: 260, category: 'sports', condition: 'fair',
    images: [img('dumbbell1'), img('dumbbell2')],
    meetupLocation: { name: '体育馆', address: '综合体育馆器材室', latitude: 39.99, longitude: 116.33 },
    status: 'published', viewCount: 234, likeCount: 41, createdAt: daysAgo(6), updatedAt: daysAgo(6)
  },
  {
    _id: uid('prod'), sellerId: 'dev_user_009', sellerName: '文具控',
    sellerAvatar: img('av9', 200, 200),
    title: '国誉活页本 B5 5本装 全新',
    description: '买多了用不完，全新未使用',
    price: 25, originalPrice: 45, category: 'stationery', condition: 'brand_new',
    images: [img('notebook1'), img('notebook2')],
    status: 'published', viewCount: 67, likeCount: 12, createdAt: daysAgo(1), updatedAt: daysAgo(1)
  },
  {
    _id: uid('prod'), sellerId: 'dev_user_010', sellerName: '音乐人',
    sellerAvatar: img('av10', 200, 200),
    title: '卡西欧计算器 fx-991CN X 中文版',
    description: '考完试出，功能正常，送电池',
    price: 60, originalPrice: 148, category: 'other', condition: 'good',
    images: [img('calc1'), img('calc2')],
    meetupLocation: { name: '图书馆', address: '图书馆二楼入口', latitude: 39.99, longitude: 116.33 },
    status: 'published', viewCount: 98, likeCount: 18, createdAt: daysAgo(3), updatedAt: daysAgo(3)
  }
]

// ========== 校园动态 ==========

export const mockFeedPosts: FeedPost[] = [
  {
    _id: uid('post'), userId: 'dev_user_001', userNickname: '校园小助手',
    userAvatar: img('avatar', 200, 200),
    content: '图书馆三楼新到了一批考研座位，有需要的同学可以去预约啦～先到先得！',
    images: [img('lib1'), img('lib2'), img('lib3')],
    location: '图书馆',
    likeCount: 128, commentCount: 3, isLiked: false, isBookmarked: false,
    createdAt: hoursAgo(1)
  },
  {
    _id: uid('post'), userId: 'dev_user_003', userNickname: '运动达人',
    userAvatar: img('av3', 200, 200),
    content: '今天下午4点篮球场见！有没有一起打球的兄弟？篮球场翻新了，地板超棒！',
    images: [img('basketball1'), img('basketball2'), img('basketball3')],
    location: '篮球场',
    likeCount: 56, commentCount: 4, isLiked: true, isBookmarked: false,
    createdAt: hoursAgo(3)
  },
  {
    _id: uid('post'), userId: 'dev_user_011', userNickname: '美食探店家',
    userAvatar: img('av11', 200, 200),
    content: '二食堂新开了螺蛳粉窗口！亲测好吃，料很足，推荐加酸笋和腐竹，阿姨不手抖！',
    images: [img('food1'), img('food2'), img('food3'), img('food4')],
    location: '二食堂',
    likeCount: 256, commentCount: 5, isLiked: false, isBookmarked: true,
    createdAt: hoursAgo(6)
  },
  {
    _id: uid('post'), userId: 'dev_user_012', userNickname: '摄影协会',
    userAvatar: img('av12', 200, 200),
    content: '秋天的校园太美了，分享一组银杏大道的照片～大家有空一定要去走走',
    images: [img('campus1'), img('campus2'), img('campus3'), img('campus4'), img('campus5'), img('campus6'), img('campus7'), img('campus8'), img('campus9')],
    location: '银杏大道',
    likeCount: 432, commentCount: 4, isLiked: false, isBookmarked: false,
    createdAt: daysAgo(1)
  },
  {
    _id: uid('post'), userId: 'dev_user_005', userNickname: '爱美女孩',
    userAvatar: img('av5', 200, 200),
    content: '有没有姐妹一起拼单买防晒霜的？安耐晒买二送一，已经凑了一个人了，还差一个！',
    images: [img('sunscreen1')],
    likeCount: 34, commentCount: 3, isLiked: false, isBookmarked: false,
    createdAt: daysAgo(1)
  },
  {
    _id: uid('post'), userId: 'dev_user_013', userNickname: '考研er',
    userAvatar: img('av13', 200, 200),
    content: '出一套全新的考研数学一复习全书（李永乐版），买错了用不上，有需要的私聊，价格好商量',
    images: [img('bookset1'), img('bookset2')],
    location: '考研自习室',
    likeCount: 78, commentCount: 3, isLiked: true, isBookmarked: true,
    createdAt: daysAgo(1)
  },
  {
    _id: uid('post'), userId: 'dev_user_014', userNickname: '猫奴一枚',
    userAvatar: img('av14', 200, 200),
    content: '在宿舍楼下发现一只超可爱的小橘猫！有人知道是谁养的吗？每天都在同一个位置晒太阳',
    images: [img('cat1'), img('cat2'), img('cat3'), img('cat4')],
    location: '9号宿舍楼',
    likeCount: 567, commentCount: 4, isLiked: false, isBookmarked: false,
    createdAt: daysAgo(2)
  },
  {
    _id: uid('post'), userId: 'dev_user_015', userNickname: '吉他手',
    userAvatar: img('av15', 200, 200),
    content: '这周五晚上7点操场有露天音乐会！有吉他弹唱、乐队表演，欢迎大家来听～',
    images: [img('music1'), img('music2')],
    location: '操场',
    likeCount: 189, commentCount: 3, isLiked: false, isBookmarked: false,
    createdAt: daysAgo(2)
  },
  {
    _id: uid('post'), userId: 'dev_user_006', userNickname: '编程小能手',
    userAvatar: img('av6', 200, 200),
    content: '有偿帮写Python大作业和数据分析，计算机学院研究生，质量保证，需要的同学私聊～',
    images: [],
    location: '计算机学院',
    likeCount: 45, commentCount: 3, isLiked: false, isBookmarked: false,
    createdAt: daysAgo(3)
  },
  {
    _id: uid('post'), userId: 'dev_user_008', userNickname: '跑步爱好者',
    userAvatar: img('av8', 200, 200),
    content: '寻跑友！每天早上6:30操场晨跑5公里，配速6分左右，男女不限，一起坚持打卡！',
    images: [img('run1'), img('run2')],
    location: '操场',
    likeCount: 92, commentCount: 3, isLiked: true, isBookmarked: false,
    createdAt: daysAgo(3)
  },
  {
    _id: uid('post'), userId: 'dev_user_009', userNickname: '动漫社社长',
    userAvatar: img('av9', 200, 200),
    content: '动漫社招新啦！不论你是看番大佬还是绘画大触，都欢迎加入我们～每周五晚7点活动中心301',
    images: [img('anime1'), img('anime2'), img('anime3'), img('anime4')],
    location: '学生活动中心',
    likeCount: 203, commentCount: 3, isLiked: false, isBookmarked: true,
    createdAt: daysAgo(4)
  },
  {
    _id: uid('post'), userId: 'dev_user_010', userNickname: '学霸笔记',
    userAvatar: img('av10', 200, 200),
    content: '分享我整理的《概率论与数理统计》期末复习笔记，需要的同学扣1，人多的话我做成PDF发网盘链接',
    images: [img('note1'), img('note2'), img('note3')],
    location: '图书馆',
    likeCount: 345, commentCount: 5, isLiked: false, isBookmarked: false,
    createdAt: daysAgo(5)
  }
]

// ========== 评论 ==========

function cmt(post: FeedPost, userId: string, nick: string, avatarSeed: string, content: string, hoursAgoVal: number, replyTo?: string, replyToNickname?: string): Comment {
  return {
    _id: uid('cmt'), postId: post._id, userId, userNickname: nick,
    userAvatar: img(avatarSeed, 100, 100),
    content, createdAt: hoursAgo(hoursAgoVal),
    replyTo, replyToNickname
  }
}

const P = mockFeedPosts // shorthand

export const mockComments: Record<string, Comment[]> = {
  // 考研座位
  [P[0]._id]: [
    cmt(P[0], 'dev_user_002', '数码控', 'av2', '谢谢提醒！已经约到了，三楼窗边位置超棒', 0.5),
    cmt(P[0], 'dev_user_003', '运动达人', 'av3', '考研的同学们加油！', 0.5),
    cmt(P[0], 'dev_user_001', '校园小助手', 'avatar', '不客气，大家互相帮助～座位还剩30个左右', 0.3, 'dev_user_002', '数码控')
  ],
  // 篮球场
  [P[1]._id]: [
    cmt(P[1], 'dev_user_007', '时尚达人', 'av7', '我来！带我一个', 2),
    cmt(P[1], 'dev_user_008', '跑步爱好者', 'av8', '新地板确实不错，昨天刚去踩过', 1.5),
    cmt(P[1], 'dev_user_003', '运动达人', 'av3', '已经凑了8个人了，再组一队！', 1, 'dev_user_007', '时尚达人'),
    cmt(P[1], 'dev_user_015', '吉他手', 'av15', '打完球正好来看我们周五的音乐会哈哈', 0.5)
  ],
  // 螺蛳粉
  [P[2]._id]: [
    cmt(P[2], 'dev_user_005', '爱美女孩', 'av5', '今天中午就去吃！', 5),
    cmt(P[2], 'dev_user_001', '校园小助手', 'avatar', '加酸笋绝了，不过味道确实有点大', 4),
    cmt(P[2], 'dev_user_012', '摄影协会', 'av12', '窗口在几楼？明天去试试', 3),
    cmt(P[2], 'dev_user_011', '美食探店家', 'av11', '二楼靠电梯那边！记得多加腐竹', 2.5, 'dev_user_012', '摄影协会'),
    cmt(P[2], 'dev_user_014', '猫奴一枚', 'av14', '今天去吃了！真的好吃，就是排了20分钟队', 1)
  ],
  // 银杏大道照片
  [P[3]._id]: [
    cmt(P[3], 'dev_user_005', '爱美女孩', 'av5', '太好看了！拿来做壁纸了～', 22),
    cmt(P[3], 'dev_user_007', '时尚达人', 'av7', '第二张的光影绝了', 20),
    cmt(P[3], 'dev_user_012', '摄影协会', 'av12', '索尼A7M4 + 24-70GM2拍的，谢谢喜欢～', 19, 'dev_user_005', '爱美女孩'),
    cmt(P[3], 'dev_user_003', '运动达人', 'av3', '明天带女朋友去拍一组', 10)
  ],
  // 拼单防晒霜
  [P[4]._id]: [
    cmt(P[4], 'dev_user_007', '时尚达人', 'av7', '我我我！加我一个', 20),
    cmt(P[4], 'dev_user_005', '爱美女孩', 'av5', '私聊你了～还差一个位置', 18, 'dev_user_007', '时尚达人'),
    cmt(P[4], 'dev_user_011', '美食探店家', 'av11', '拼完了吗？我也想要', 10)
  ],
  // 考研书
  [P[5]._id]: [
    cmt(P[5], 'dev_user_002', '数码控', 'av2', '多少钱出？', 18),
    cmt(P[5], 'dev_user_013', '考研er', 'av13', '50块包邮，全新没用过', 17, 'dev_user_002', '数码控'),
    cmt(P[5], 'dev_user_001', '校园小助手', 'avatar', '已私信，诚心要', 10)
  ],
  // 小橘猫
  [P[6]._id]: [
    cmt(P[6], 'dev_user_005', '爱美女孩', 'av5', '好可爱啊啊啊！我明天要去看看它', 40),
    cmt(P[6], 'dev_user_009', '动漫社社长', 'av9', '这只猫我见过！好像是楼下超市阿姨养的', 35),
    cmt(P[6], 'dev_user_014', '猫奴一枚', 'av14', '真的吗？那我明天问问阿姨', 30, 'dev_user_009', '动漫社社长'),
    cmt(P[6], 'dev_user_011', '美食探店家', 'av11', '我上次还给它喂了火腿肠，超乖的', 20)
  ],
  // 露天音乐会
  [P[7]._id]: [
    cmt(P[7], 'dev_user_003', '运动达人', 'av3', '期待！唱什么歌？', 40),
    cmt(P[7], 'dev_user_015', '吉他手', 'av15', '有周杰伦、陈奕迅的，还有原创曲目！', 39, 'dev_user_003', '运动达人'),
    cmt(P[7], 'dev_user_012', '摄影协会', 'av12', '我来帮你们拍照记录～', 30)
  ],
  // Python代写
  [P[8]._id]: [
    cmt(P[8], 'dev_user_002', '数码控', 'av2', '学长能帮看下爬虫作业吗？', 60),
    cmt(P[8], 'dev_user_006', '编程小能手', 'av6', '可以的，私聊发我要求', 58, 'dev_user_002', '数码控'),
    cmt(P[8], 'dev_user_010', '学霸笔记', 'av10', '推荐！上次帮我做了数据可视化，分很高', 40)
  ],
  // 晨跑
  [P[9]._id]: [
    cmt(P[9], 'dev_user_001', '校园小助手', 'avatar', '6:30有点早……能不能7点？', 50),
    cmt(P[9], 'dev_user_008', '跑步爱好者', 'av8', '可以协商！7点也行，私聊加群', 48, 'dev_user_001', '校园小助手'),
    cmt(P[9], 'dev_user_013', '考研er', 'av13', '跑完步正好去自习室，完美', 30)
  ],
  // 动漫社招新
  [P[10]._id]: [
    cmt(P[10], 'dev_user_005', '爱美女孩', 'av5', '不会画画可以加吗？纯看番那种', 80),
    cmt(P[10], 'dev_user_009', '动漫社社长', 'av9', '当然可以！看番也是我们重要活动哈哈', 78, 'dev_user_005', '爱美女孩'),
    cmt(P[10], 'dev_user_015', '吉他手', 'av15', '你们社有没有会编曲的？想合作', 50)
  ],
  // 概率论笔记
  [P[11]._id]: [
    cmt(P[11], 'dev_user_002', '数码控', 'av2', '11111，期末就靠你了', 100),
    cmt(P[11], 'dev_user_005', '爱美女孩', 'av5', '1！求求了，概率论好难', 90),
    cmt(P[11], 'dev_user_003', '运动达人', 'av3', '111', 85),
    cmt(P[11], 'dev_user_007', '时尚达人', 'av7', '+1，需要需要', 80),
    cmt(P[11], 'dev_user_010', '学霸笔记', 'av10', '超过20个人了！今晚整理好发网盘，大家关注一下后续帖子', 70)
  ]
}

// ========== 会话 & 消息 ==========

function mockMsg(convId: string, senderId: string, content: string, type: 'text' | 'image' | 'product_card' = 'text', hoursAgoVal = 1): Message {
  return {
    _id: uid('msg'), conversationId: convId, senderId, receiverId: 'dev_user_001',
    content, type,
    imageUrl: type === 'image' ? img('msg-img-' + content.slice(0, 6)) : undefined,
    productCard: type === 'product_card' ? { productId: mockProducts[0]._id, title: mockProducts[0].title, price: mockProducts[0].price, image: mockProducts[0].images[0] } : undefined,
    status: 'read', createdAt: hoursAgo(hoursAgoVal)
  }
}

const conv1Id = uid('conv')
const conv2Id = uid('conv')
const conv3Id = uid('conv')
const conv4Id = uid('conv')
const conv5Id = uid('conv')

export const mockConversations: Conversation[] = [
  {
    _id: conv1Id, participants: ['dev_user_001', 'dev_user_002'],
    participantInfo: [
      { userId: 'dev_user_001', nickname: '校园小助手', avatar: img('avatar', 100, 100) },
      { userId: 'dev_user_002', nickname: '数码控', avatar: img('av2', 100, 100) }
    ],
    lastMessage: mockMsg(conv1Id, 'dev_user_002', '好的，那就明天下午3点图书馆门口见！', 'text', 0.5),
    unreadCount: 2, createdAt: daysAgo(30), updatedAt: hoursAgo(0.5)
  },
  {
    _id: conv2Id, participants: ['dev_user_001', 'dev_user_005'],
    participantInfo: [
      { userId: 'dev_user_001', nickname: '校园小助手', avatar: img('avatar', 100, 100) },
      { userId: 'dev_user_005', nickname: '爱美女孩', avatar: img('av5', 100, 100) }
    ],
    lastMessage: mockMsg(conv2Id, 'dev_user_005', '好的好的，谢谢啦～', 'text', 2),
    unreadCount: 0, createdAt: daysAgo(20), updatedAt: hoursAgo(2)
  },
  {
    _id: conv3Id, participants: ['dev_user_001', 'dev_user_003'],
    participantInfo: [
      { userId: 'dev_user_001', nickname: '校园小助手', avatar: img('avatar', 100, 100) },
      { userId: 'dev_user_003', nickname: '运动达人', avatar: img('av3', 100, 100) }
    ],
    lastMessage: mockMsg(conv3Id, 'dev_user_003', '[图片]', 'image', 24),
    unreadCount: 1, createdAt: daysAgo(15), updatedAt: hoursAgo(24)
  },
  {
    _id: conv4Id, participants: ['dev_user_001', 'dev_user_006'],
    participantInfo: [
      { userId: 'dev_user_001', nickname: '校园小助手', avatar: img('avatar', 100, 100) },
      { userId: 'dev_user_006', nickname: '极客宅', avatar: img('av6', 100, 100) }
    ],
    lastMessage: mockMsg(conv4Id, 'dev_user_006', '还能再便宜点吗？', 'text', 48),
    unreadCount: 0, createdAt: daysAgo(10), updatedAt: hoursAgo(48)
  },
  {
    _id: conv5Id, participants: ['dev_user_001', 'dev_user_011'],
    participantInfo: [
      { userId: 'dev_user_001', nickname: '校园小助手', avatar: img('avatar', 100, 100) },
      { userId: 'dev_user_011', nickname: '美食探店家', avatar: img('av11', 100, 100) }
    ],
    lastMessage: mockMsg(conv5Id, 'dev_user_001', '下次一起去吃啊', 'text', 72),
    unreadCount: 0, createdAt: daysAgo(5), updatedAt: hoursAgo(72)
  }
]

export const mockMessages: Record<string, Message[]> = {
  [conv1Id]: [
    mockMsg(conv1Id, 'dev_user_002', '你好，iPad还在吗？', 'text', 24),
    mockMsg(conv1Id, 'dev_user_001', '在的，您什么时候方便看？', 'text', 23),
    mockMsg(conv1Id, 'dev_user_002', '明天下午可以吗？', 'text', 22),
    mockMsg(conv1Id, 'dev_user_001', '可以的，在图书馆门口碰面？', 'text', 21),
    mockMsg(conv1Id, 'dev_user_002', '好的，那就明天下午3点图书馆门口见！', 'text', 20),
    mockMsg(conv1Id, 'dev_user_001', '没问题，到时候见', 'text', 19),
    mockMsg(conv1Id, 'dev_user_002', '对了，价格还能小刀吗？', 'text', 1),
    mockMsg(conv1Id, 'dev_user_001', '最低4100，真的很新了', 'text', 0.5),
    mockMsg(conv1Id, 'dev_user_002', '好的，那就明天下午3点图书馆门口见！', 'text', 0.5)
  ],
  [conv2Id]: [
    mockMsg(conv2Id, 'dev_user_005', '亲，神仙水还在吗？', 'text', 50),
    mockMsg(conv2Id, 'dev_user_001', '在的在的', 'text', 49),
    mockMsg(conv2Id, 'dev_user_005', '能不能小刀呀', 'text', 48),
    mockMsg(conv2Id, 'dev_user_001', '650最低了，全新的呢', 'text', 47),
    mockMsg(conv2Id, 'dev_user_005', '好的好的，谢谢啦～', 'text', 2)
  ],
  [conv3Id]: [
    mockMsg(conv3Id, 'dev_user_003', '球拍成色怎么样？', 'text', 72),
    mockMsg(conv3Id, 'dev_user_001', '很新的，只用过几次', 'text', 71),
    mockMsg(conv3Id, 'dev_user_003', '能拍个照片看看吗', 'text', 70),
    mockMsg(conv3Id, 'dev_user_003', '[图片]', 'image', 24)
  ],
  [conv4Id]: [
    mockMsg(conv4Id, 'dev_user_006', '键盘还在吗', 'text', 96),
    mockMsg(conv4Id, 'dev_user_001', '在的', 'text', 95),
    mockMsg(conv4Id, 'dev_user_006', '还能再便宜点吗？', 'text', 48)
  ],
  [conv5Id]: [
    mockMsg(conv5Id, 'dev_user_011', '二食堂螺蛳粉真的好吃', 'text', 96),
    mockMsg(conv5Id, 'dev_user_001', '下次一起去吃啊', 'text', 72)
  ]
}

// ========== 商品评价 ==========

export interface MockReview {
  _id: string
  productId: string
  userId: string
  userNickname: string
  userAvatar: string
  rating: number
  content: string
  images: string[]
  createdAt: number
}

export const mockReviews: Record<string, MockReview[]> = {
  [mockProducts[0]._id]: [
    { _id: uid('rv'), productId: mockProducts[0]._id, userId: 'dev_user_002', userNickname: '数码控', userAvatar: img('av2', 100, 100), rating: 5, content: '书很新，笔记也很详细，期末复习帮了大忙！', images: [], createdAt: daysAgo(2) },
    { _id: uid('rv'), productId: mockProducts[0]._id, userId: 'dev_user_003', userNickname: '运动达人', userAvatar: img('av3', 100, 100), rating: 4, content: '整体不错，就是封面有点折痕，不过不影响使用', images: [], createdAt: daysAgo(5) }
  ],
  [mockProducts[1]._id]: [
    { _id: uid('rv'), productId: mockProducts[1]._id, userId: 'dev_user_005', userNickname: '爱美女孩', userAvatar: img('av5', 100, 100), rating: 5, content: '卖家很nice，iPad成色比描述的还要好，考研必备！', images: [], createdAt: daysAgo(1) },
    { _id: uid('rv'), productId: mockProducts[1]._id, userId: 'dev_user_006', userNickname: '极客宅', userAvatar: img('av6', 100, 100), rating: 5, content: '交易顺利，还送了保护壳，好评！', images: [], createdAt: daysAgo(3) },
    { _id: uid('rv'), productId: mockProducts[1]._id, userId: 'dev_user_007', userNickname: '时尚达人', userAvatar: img('av7', 100, 100), rating: 4, content: '屏幕有一个小划痕不过不仔细看看不出来', images: [], createdAt: daysAgo(7) }
  ],
  [mockProducts[2]._id]: [
    { _id: uid('rv'), productId: mockProducts[2]._id, userId: 'dev_user_008', userNickname: '寝室好物', userAvatar: img('av8', 100, 100), rating: 5, content: '球拍手感很好，线也重新拉过了，打了几场很顺手', images: [], createdAt: daysAgo(4) }
  ],
  [mockProducts[4]._id]: [
    { _id: uid('rv'), productId: mockProducts[4]._id, userId: 'dev_user_009', userNickname: '文具控', userAvatar: img('av9', 100, 100), rating: 5, content: '正品，日期也新鲜，比专柜便宜好多！', images: [], createdAt: daysAgo(1) },
    { _id: uid('rv'), productId: mockProducts[4]._id, userId: 'dev_user_010', userNickname: '音乐人', userAvatar: img('av10', 100, 100), rating: 5, content: '包装很仔细，还送了一个小样，超贴心的卖家', images: [], createdAt: daysAgo(2) }
  ]
}

// ========== 通知 ==========

export const mockNotifications: Notification[] = [
  {
    _id: uid('notif'), userId: 'dev_user_001',
    type: 'trade', title: '交易提醒',
    content: '您与"数码控"的iPad交易已预约成功，请按时面交',
    isRead: false, relatedId: 'trade_001', createdAt: hoursAgo(1)
  },
  {
    _id: uid('notif'), userId: 'dev_user_001',
    type: 'community', title: '互动提醒',
    content: '您发布的动态获得了128个赞和23条评论',
    isRead: false, relatedId: mockFeedPosts[0]._id, createdAt: hoursAgo(3)
  },
  {
    _id: uid('notif'), userId: 'dev_user_001',
    type: 'credit', title: '信用加分',
    content: '恭喜！完成一笔交易，信用分 +5（当前98分）',
    isRead: true, createdAt: daysAgo(1)
  },
  {
    _id: uid('notif'), userId: 'dev_user_001',
    type: 'system', title: '系统通知',
    content: '二手校园V2.0版本已上线，新增校园圈和信用积分功能',
    isRead: true, createdAt: daysAgo(3)
  },
  {
    _id: uid('notif'), userId: 'dev_user_001',
    type: 'community', title: '评论提醒',
    content: '"数码控"回复了你的评论',
    isRead: true, relatedId: mockFeedPosts[0]._id, createdAt: daysAgo(3)
  }
]

// ========== 信用记录 ==========

export const mockCreditHistory: { list: CreditRecord[]; score: number } = {
  list: [
    { _id: uid('cr'), userId: 'dev_user_001', type: 'trade_complete', score: 5, reason: '完成交易：iPad Pro 2022', createdAt: daysAgo(1) },
    { _id: uid('cr'), userId: 'dev_user_001', type: 'good_rating', score: 2, reason: '获得好评：交易愉快', createdAt: daysAgo(7) },
    { _id: uid('cr'), userId: 'dev_user_001', type: 'trade_complete', score: 5, reason: '完成交易：高等数学上下册', createdAt: daysAgo(14) },
    { _id: uid('cr'), userId: 'dev_user_001', type: 'good_rating', score: 2, reason: '获得好评：卖家很nice', createdAt: daysAgo(30) },
    { _id: uid('cr'), userId: 'dev_user_001', type: 'report_valid', score: 5, reason: '有效举报：虚假商品信息', createdAt: daysAgo(45) }
  ],
  score: 98
}
