// ============================================================
// 知识域数据结构
// ============================================================

export interface KnowledgeDomain {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}

// 概念：一个可学习的英语单词/短语
export interface Concept {
  id: string;
  domain: string;          // 所属知识域
  term: string;            // 英文单词（朗读时读这个）
  definition: string;      // 中文释义
  example?: string;        // 例句
  category: string;        // 子分类（用于分块训练）
  relatedIds: string[];    // 关联概念 ID（用于联想训练）
  difficulty: 1 | 2 | 3;   // 难度等级
  mnemonicHint?: string;   // 谐音/联想助记
  emoji?: string;          // 视觉符号
}

// 联想链组：一组有故事关联的单词
export interface AssociationChain {
  title: string;
  description: string;
  conceptIds: string[];
  narrative: string;       // 推荐的联想故事线索
}

// 分块组：按类别组织的单词
export interface ChunkGroup {
  category: string;
  description: string;
  conceptIds: string[];
}

// 记忆宫殿场景
export interface PalaceScene {
  name: string;
  icon: string;
  description: string;
  locations: PalaceLocation[];
}

export interface PalaceLocation {
  name: string;
  visualHint: string;
}

// ============================================================
// 知识域列表（4 个英语主题）
// ============================================================

export const domains: KnowledgeDomain[] = [
  {
    id: 'animals',
    name: 'Animals 动物',
    icon: '🐾',
    description: '家养、野生、海洋、昆虫鸟类,最受小朋友欢迎的主题',
    color: '#F59E0B',
  },
  {
    id: 'food',
    name: 'Food 食物',
    icon: '🍎',
    description: '水果、饮料、主食、零食——一起到餐桌学单词',
    color: '#EF4444',
  },
  {
    id: 'colors',
    name: 'Colors & Numbers 颜色数字',
    icon: '🎨',
    description: '常见颜色 + 数到 20,把生活中的彩虹和数字说出来',
    color: '#8B5CF6',
  },
  {
    id: 'family',
    name: 'Family & Body 家人身体',
    icon: '👪',
    description: '我的家人和身体——最贴近孩子日常的两组词',
    color: '#10B981',
  },
];

export const DIFFICULTY_LABEL: Record<1 | 2 | 3, string> = {
  1: '初级',
  2: '中级',
  3: '高级',
};

// ============================================================
// Animals 动物
// ============================================================

export const animalConcepts: Concept[] = [
  // ---- 初级 ----
  {
    id: 'ani-cat', domain: 'animals', term: 'cat', emoji: '🐱',
    definition: '猫(kæt)', example: 'I see a cat.',
    category: '家养动物 Farm', relatedIds: ['ani-dog', 'ani-fish'],
    difficulty: 1, mnemonicHint: '凯特 → cat,会喵喵叫的小可爱',
  },
  {
    id: 'ani-dog', domain: 'animals', term: 'dog', emoji: '🐶',
    definition: '狗(dɔːɡ)', example: 'The dog is big.',
    category: '家养动物 Farm', relatedIds: ['ani-cat', 'ani-cow'],
    difficulty: 1, mnemonicHint: '道格 → dog,汪汪汪摇尾巴',
  },
  {
    id: 'ani-pig', domain: 'animals', term: 'pig', emoji: '🐷',
    definition: '猪(pɪɡ)', example: 'Pigs say oink oink.',
    category: '家养动物 Farm', relatedIds: ['ani-cow', 'ani-sheep'],
    difficulty: 1, mnemonicHint: '「噼」一口吃光,pig',
  },
  {
    id: 'ani-cow', domain: 'animals', term: 'cow', emoji: '🐄',
    definition: '奶牛(kaʊ)', example: 'Cows give milk.',
    category: '家养动物 Farm', relatedIds: ['ani-pig', 'food-milk'],
    difficulty: 1, mnemonicHint: '靠(cow)近它,可以挤到牛奶',
  },
  {
    id: 'ani-duck', domain: 'animals', term: 'duck', emoji: '🦆',
    definition: '鸭子(dʌk)', example: 'Ducks swim in water.',
    category: '家养动物 Farm', relatedIds: ['ani-bird', 'ani-fish'],
    difficulty: 1, mnemonicHint: '达克 → duck,嘎嘎嘎游水',
  },
  {
    id: 'ani-fish', domain: 'animals', term: 'fish', emoji: '🐟',
    definition: '鱼(fɪʃ)', example: 'Fish live in water.',
    category: '海洋动物 Sea', relatedIds: ['ani-duck', 'ani-dolphin'],
    difficulty: 1, mnemonicHint: '飞煦 → fish,水里游的小精灵',
  },
  {
    id: 'ani-bird', domain: 'animals', term: 'bird', emoji: '🐦',
    definition: '鸟(bɜːrd)', example: 'Birds can fly.',
    category: '昆虫鸟类 Bugs & Birds', relatedIds: ['ani-duck', 'ani-bee'],
    difficulty: 1, mnemonicHint: '「伯德」→ bird,展翅飞翔',
  },
  {
    id: 'ani-bee', domain: 'animals', term: 'bee', emoji: '🐝',
    definition: '蜜蜂(biː)', example: 'Bees make honey.',
    category: '昆虫鸟类 Bugs & Birds', relatedIds: ['ani-bird', 'ani-butterfly'],
    difficulty: 1, mnemonicHint: '「必」勤劳 → bee,嗡嗡采蜜',
  },

  // ---- 中级 ----
  {
    id: 'ani-lion', domain: 'animals', term: 'lion', emoji: '🦁',
    definition: '狮子(ˈlaɪən)', example: 'A lion is brave.',
    category: '野生动物 Wild', relatedIds: ['ani-tiger', 'ani-bear'],
    difficulty: 2, mnemonicHint: '莱恩 → lion,森林之王',
  },
  {
    id: 'ani-tiger', domain: 'animals', term: 'tiger', emoji: '🐯',
    definition: '老虎(ˈtaɪɡər)', example: 'Tigers have stripes.',
    category: '野生动物 Wild', relatedIds: ['ani-lion', 'ani-panda'],
    difficulty: 2, mnemonicHint: '泰格 → tiger,身上有条纹',
  },
  {
    id: 'ani-bear', domain: 'animals', term: 'bear', emoji: '🐻',
    definition: '熊(bɛr)', example: 'Bears love honey.',
    category: '野生动物 Wild', relatedIds: ['ani-lion', 'ani-panda'],
    difficulty: 2, mnemonicHint: '「贝儿」→ bear,毛茸茸爱吃蜂蜜',
  },
  {
    id: 'ani-horse', domain: 'animals', term: 'horse', emoji: '🐴',
    definition: '马(hɔːrs)', example: 'Horses run fast.',
    category: '家养动物 Farm', relatedIds: ['ani-cow', 'ani-sheep'],
    difficulty: 2, mnemonicHint: '「豁是」→ horse,骑着飞奔',
  },
  {
    id: 'ani-sheep', domain: 'animals', term: 'sheep', emoji: '🐑',
    definition: '绵羊(ʃiːp)', example: 'Sheep are fluffy.',
    category: '家养动物 Farm', relatedIds: ['ani-pig', 'ani-cow'],
    difficulty: 2, mnemonicHint: '「谁扑」→ sheep,白云一样的毛',
  },
  {
    id: 'ani-rabbit', domain: 'animals', term: 'rabbit', emoji: '🐰',
    definition: '兔子(ˈræbɪt)', example: 'Rabbits hop and hop.',
    category: '家养动物 Farm', relatedIds: ['ani-cat', 'ani-squirrel'],
    difficulty: 2, mnemonicHint: '瑞比 → rabbit,蹦蹦跳跳的长耳朵',
  },
  {
    id: 'ani-monkey', domain: 'animals', term: 'monkey', emoji: '🐵',
    definition: '猴子(ˈmʌŋki)', example: 'Monkeys climb trees.',
    category: '野生动物 Wild', relatedIds: ['ani-tiger', 'ani-kangaroo'],
    difficulty: 2, mnemonicHint: '「忙key」→ monkey,忙着爬树找钥匙',
  },
  {
    id: 'ani-snake', domain: 'animals', term: 'snake', emoji: '🐍',
    definition: '蛇(sneɪk)', example: 'Snakes are long.',
    category: '野生动物 Wild', relatedIds: ['ani-crocodile'],
    difficulty: 2, mnemonicHint: '「死奶克」→ snake,细长细长',
  },
  {
    id: 'ani-panda', domain: 'animals', term: 'panda', emoji: '🐼',
    definition: '熊猫(ˈpændə)', example: 'Pandas eat bamboo.',
    category: '野生动物 Wild', relatedIds: ['ani-bear', 'ani-tiger'],
    difficulty: 2, mnemonicHint: '盼达 → panda,国宝爱竹子',
  },

  // ---- 高级 ----
  {
    id: 'ani-elephant', domain: 'animals', term: 'elephant', emoji: '🐘',
    definition: '大象(ˈelɪfənt)', example: 'Elephants have big ears.',
    category: '野生动物 Wild', relatedIds: ['ani-giraffe', 'ani-kangaroo'],
    difficulty: 3, mnemonicHint: '艾拉房特 → elephant,大鼻子长长的',
  },
  {
    id: 'ani-giraffe', domain: 'animals', term: 'giraffe', emoji: '🦒',
    definition: '长颈鹿(dʒəˈræf)', example: 'Giraffes have long necks.',
    category: '野生动物 Wild', relatedIds: ['ani-elephant', 'ani-kangaroo'],
    difficulty: 3, mnemonicHint: '「激瑞夫」→ giraffe,脖子伸到云里',
  },
  {
    id: 'ani-penguin', domain: 'animals', term: 'penguin', emoji: '🐧',
    definition: '企鹅(ˈpeŋɡwɪn)', example: 'Penguins live in the cold.',
    category: '海洋动物 Sea', relatedIds: ['ani-dolphin', 'ani-fish'],
    difficulty: 3, mnemonicHint: '「盆跪」→ penguin,穿小黑袍摇摇走',
  },
  {
    id: 'ani-dolphin', domain: 'animals', term: 'dolphin', emoji: '🐬',
    definition: '海豚(ˈdɑːlfɪn)', example: 'Dolphins are very smart.',
    category: '海洋动物 Sea', relatedIds: ['ani-fish', 'ani-penguin'],
    difficulty: 3, mnemonicHint: '「多芬」→ dolphin,聪明的海中朋友',
  },
  {
    id: 'ani-butterfly', domain: 'animals', term: 'butterfly', emoji: '🦋',
    definition: '蝴蝶(ˈbʌtərflaɪ)', example: 'The butterfly is pretty.',
    category: '昆虫鸟类 Bugs & Birds', relatedIds: ['ani-bee', 'ani-bird'],
    difficulty: 3, mnemonicHint: 'butter(黄油) + fly(飞)→ 像会飞的黄油花纹',
  },
  {
    id: 'ani-crocodile', domain: 'animals', term: 'crocodile', emoji: '🐊',
    definition: '鳄鱼(ˈkrɒkədaɪl)', example: 'Crocodiles have big teeth.',
    category: '野生动物 Wild', relatedIds: ['ani-snake', 'ani-lion'],
    difficulty: 3, mnemonicHint: '「哭啊抠的奥」→ crocodile,大嘴巴张一张',
  },
  {
    id: 'ani-kangaroo', domain: 'animals', term: 'kangaroo', emoji: '🦘',
    definition: '袋鼠(ˌkæŋɡəˈruː)', example: 'Kangaroos jump high.',
    category: '野生动物 Wild', relatedIds: ['ani-rabbit', 'ani-elephant'],
    difficulty: 3, mnemonicHint: '「抗阁如」→ kangaroo,肚子里有小口袋',
  },
  {
    id: 'ani-squirrel', domain: 'animals', term: 'squirrel', emoji: '🐿️',
    definition: '松鼠(ˈskwɜːrəl)', example: 'Squirrels love nuts.',
    category: '昆虫鸟类 Bugs & Birds', relatedIds: ['ani-rabbit', 'ani-bird'],
    difficulty: 3, mnemonicHint: '「思挎肉」→ squirrel,大尾巴藏松果',
  },
];

// ============================================================
// Food 食物
// ============================================================

export const foodConcepts: Concept[] = [
  // ---- 初级 ----
  {
    id: 'food-apple', domain: 'food', term: 'apple', emoji: '🍎',
    definition: '苹果(ˈæpl)', example: 'I like apples.',
    category: '水果 Fruits', relatedIds: ['food-banana', 'food-orange'],
    difficulty: 1, mnemonicHint: '阿婆 → apple,红红圆圆的苹果',
  },
  {
    id: 'food-egg', domain: 'food', term: 'egg', emoji: '🥚',
    definition: '鸡蛋(eɡ)', example: 'An egg is white.',
    category: '主食 Staples', relatedIds: ['food-bread', 'food-milk'],
    difficulty: 1, mnemonicHint: '「挨个」排好 → egg,白白的蛋',
  },
  {
    id: 'food-milk', domain: 'food', term: 'milk', emoji: '🥛',
    definition: '牛奶(mɪlk)', example: 'I drink milk every day.',
    category: '饮料 Drinks', relatedIds: ['food-tea', 'food-water'],
    difficulty: 1, mnemonicHint: '「谜哦克」→ milk,白白甜甜',
  },
  {
    id: 'food-rice', domain: 'food', term: 'rice', emoji: '🍚',
    definition: '米饭(raɪs)', example: 'Rice is yummy.',
    category: '主食 Staples', relatedIds: ['food-bread', 'food-noodles'],
    difficulty: 1, mnemonicHint: '「赖斯」→ rice,一粒粒小白米',
  },
  {
    id: 'food-bread', domain: 'food', term: 'bread', emoji: '🍞',
    definition: '面包(brɛd)', example: 'I eat bread for breakfast.',
    category: '主食 Staples', relatedIds: ['food-cake', 'food-rice'],
    difficulty: 1, mnemonicHint: '「不来的」→ bread,软软的面包',
  },
  {
    id: 'food-cake', domain: 'food', term: 'cake', emoji: '🍰',
    definition: '蛋糕(keɪk)', example: 'Happy birthday! Here is a cake.',
    category: '零食甜点 Snacks', relatedIds: ['food-chocolate', 'food-icecream'],
    difficulty: 1, mnemonicHint: '「凯克」→ cake,生日最爱',
  },
  {
    id: 'food-tea', domain: 'food', term: 'tea', emoji: '🍵',
    definition: '茶(tiː)', example: 'Mom drinks tea.',
    category: '饮料 Drinks', relatedIds: ['food-milk', 'food-water'],
    difficulty: 1, mnemonicHint: '「踢」一口 → tea,热腾腾',
  },
  {
    id: 'food-jam', domain: 'food', term: 'jam', emoji: '🍓',
    definition: '果酱(dʒæm)', example: 'Jam is sweet.',
    category: '零食甜点 Snacks', relatedIds: ['food-bread', 'food-strawberry'],
    difficulty: 1, mnemonicHint: '「加么」→ jam,抹在面包上甜滋滋',
  },

  // ---- 中级 ----
  {
    id: 'food-banana', domain: 'food', term: 'banana', emoji: '🍌',
    definition: '香蕉(bəˈnænə)', example: 'Monkeys like bananas.',
    category: '水果 Fruits', relatedIds: ['food-apple', 'food-orange'],
    difficulty: 2, mnemonicHint: '「巴那那」→ banana,黄黄弯弯',
  },
  {
    id: 'food-orange', domain: 'food', term: 'orange', emoji: '🍊',
    definition: '橙子(ˈɔːrɪndʒ)', example: 'Orange juice is tasty.',
    category: '水果 Fruits', relatedIds: ['food-apple', 'food-grape'],
    difficulty: 2, mnemonicHint: '「奥润纸」→ orange,又是颜色又是水果',
  },
  {
    id: 'food-grape', domain: 'food', term: 'grape', emoji: '🍇',
    definition: '葡萄(ɡreɪp)', example: 'Grapes are sweet.',
    category: '水果 Fruits', relatedIds: ['food-apple', 'food-strawberry'],
    difficulty: 2, mnemonicHint: '「给瑞婆」→ grape,一串串紫色小球',
  },
  {
    id: 'food-water', domain: 'food', term: 'water', emoji: '💧',
    definition: '水(ˈwɔːtər)', example: 'Drink more water!',
    category: '饮料 Drinks', relatedIds: ['food-milk', 'food-juice'],
    difficulty: 2, mnemonicHint: '「沃特儿」→ water,透明清凉',
  },
  {
    id: 'food-juice', domain: 'food', term: 'juice', emoji: '🧃',
    definition: '果汁(dʒuːs)', example: 'I want some juice.',
    category: '饮料 Drinks', relatedIds: ['food-water', 'food-orange'],
    difficulty: 2, mnemonicHint: '「猪丝」→ juice,甜甜的果汁',
  },
  {
    id: 'food-meat', domain: 'food', term: 'meat', emoji: '🍖',
    definition: '肉(miːt)', example: 'I eat meat and rice.',
    category: '主食 Staples', relatedIds: ['food-rice', 'food-hamburger'],
    difficulty: 2, mnemonicHint: '「密特」→ meat,香喷喷的肉',
  },
  {
    id: 'food-cheese', domain: 'food', term: 'cheese', emoji: '🧀',
    definition: '奶酪(tʃiːz)', example: 'Mice love cheese.',
    category: '主食 Staples', relatedIds: ['food-milk', 'food-pizza'],
    difficulty: 2, mnemonicHint: '「起司」→ cheese,拍照喊它',
  },
  {
    id: 'food-pizza', domain: 'food', term: 'pizza', emoji: '🍕',
    definition: '披萨(ˈpiːtsə)', example: 'Pizza has cheese and meat.',
    category: '主食 Staples', relatedIds: ['food-cheese', 'food-hamburger'],
    difficulty: 2, mnemonicHint: '「披萨」→ pizza,大圆饼',
  },
  {
    id: 'food-soup', domain: 'food', term: 'soup', emoji: '🍲',
    definition: '汤(suːp)', example: 'The soup is hot.',
    category: '主食 Staples', relatedIds: ['food-noodles', 'food-rice'],
    difficulty: 2, mnemonicHint: '「素普」→ soup,热乎乎暖胃',
  },

  // ---- 高级 ----
  {
    id: 'food-chocolate', domain: 'food', term: 'chocolate', emoji: '🍫',
    definition: '巧克力(ˈtʃɑːklət)', example: 'Chocolate is my favorite.',
    category: '零食甜点 Snacks', relatedIds: ['food-cake', 'food-icecream'],
    difficulty: 3, mnemonicHint: '巧克力 → chocolate,直接是音译',
  },
  {
    id: 'food-strawberry', domain: 'food', term: 'strawberry', emoji: '🍓',
    definition: '草莓(ˈstrɔːberi)', example: 'Strawberries are red and sweet.',
    category: '水果 Fruits', relatedIds: ['food-grape', 'food-watermelon'],
    difficulty: 3, mnemonicHint: 'straw(稻草)+ berry(浆果),草地里的红宝石',
  },
  {
    id: 'food-watermelon', domain: 'food', term: 'watermelon', emoji: '🍉',
    definition: '西瓜(ˈwɔːtərmelən)', example: 'Watermelon is cold and sweet.',
    category: '水果 Fruits', relatedIds: ['food-strawberry', 'food-apple'],
    difficulty: 3, mnemonicHint: 'water(水)+ melon(瓜)→ 水瓜 = 西瓜',
  },
  {
    id: 'food-hamburger', domain: 'food', term: 'hamburger', emoji: '🍔',
    definition: '汉堡(ˈhæmbɜːrɡər)', example: 'I want a hamburger.',
    category: '主食 Staples', relatedIds: ['food-pizza', 'food-sandwich'],
    difficulty: 3, mnemonicHint: '汉堡 → hamburger,音译就是它',
  },
  {
    id: 'food-icecream', domain: 'food', term: 'ice cream', emoji: '🍦',
    definition: '冰淇淋(aɪs kriːm)', example: 'Ice cream is cold.',
    category: '零食甜点 Snacks', relatedIds: ['food-cake', 'food-chocolate'],
    difficulty: 3, mnemonicHint: 'ice(冰)+ cream(奶油)→ 冰奶油',
  },
  {
    id: 'food-sandwich', domain: 'food', term: 'sandwich', emoji: '🥪',
    definition: '三明治(ˈsænwɪtʃ)', example: 'A sandwich for lunch.',
    category: '主食 Staples', relatedIds: ['food-hamburger', 'food-bread'],
    difficulty: 3, mnemonicHint: '三明治 → sandwich,面包夹配料',
  },
  {
    id: 'food-noodles', domain: 'food', term: 'noodles', emoji: '🍜',
    definition: '面条(ˈnuːdlz)', example: 'I love noodles.',
    category: '主食 Staples', relatedIds: ['food-rice', 'food-soup'],
    difficulty: 3, mnemonicHint: '「怒斗斯」→ noodles,长长一根根',
  },
  {
    id: 'food-vegetables', domain: 'food', term: 'vegetables', emoji: '🥦',
    definition: '蔬菜(ˈvedʒtəblz)', example: 'Vegetables are healthy.',
    category: '零食甜点 Snacks', relatedIds: ['food-apple', 'food-meat'],
    difficulty: 3, mnemonicHint: '「喂着它抱」→ vegetables,身体爱吃',
  },
];

// ============================================================
// Colors & Numbers 颜色与数字
// ============================================================

export const colorConcepts: Concept[] = [
  // ---- 初级 基础颜色 ----
  {
    id: 'col-red', domain: 'colors', term: 'red', emoji: '🔴',
    definition: '红色(red)', example: 'Apples are red.',
    category: '基础颜色 Basic Colors', relatedIds: ['col-blue', 'col-yellow'],
    difficulty: 1, mnemonicHint: '「瑞的」→ red,像火焰一样',
  },
  {
    id: 'col-blue', domain: 'colors', term: 'blue', emoji: '🔵',
    definition: '蓝色(bluː)', example: 'The sky is blue.',
    category: '基础颜色 Basic Colors', relatedIds: ['col-red', 'col-green'],
    difficulty: 1, mnemonicHint: '「不鲁」→ blue,像海洋一样',
  },
  {
    id: 'col-green', domain: 'colors', term: 'green', emoji: '🟢',
    definition: '绿色(ɡriːn)', example: 'Grass is green.',
    category: '基础颜色 Basic Colors', relatedIds: ['col-yellow', 'col-blue'],
    difficulty: 1, mnemonicHint: '「格林」→ green,像树叶一样',
  },
  {
    id: 'col-yellow', domain: 'colors', term: 'yellow', emoji: '🟡',
    definition: '黄色(ˈjeloʊ)', example: 'The sun is yellow.',
    category: '基础颜色 Basic Colors', relatedIds: ['col-red', 'col-orange'],
    difficulty: 1, mnemonicHint: '「耶漏」→ yellow,像太阳一样',
  },
  {
    id: 'col-black', domain: 'colors', term: 'black', emoji: '⚫',
    definition: '黑色(blæk)', example: 'The cat is black.',
    category: '基础颜色 Basic Colors', relatedIds: ['col-white', 'col-gray'],
    difficulty: 1, mnemonicHint: '「不来克」→ black,像夜晚一样',
  },
  {
    id: 'col-white', domain: 'colors', term: 'white', emoji: '⚪',
    definition: '白色(waɪt)', example: 'Milk is white.',
    category: '基础颜色 Basic Colors', relatedIds: ['col-black', 'col-gray'],
    difficulty: 1, mnemonicHint: '「歪特」→ white,像雪一样',
  },

  // ---- 初级 小数字 ----
  {
    id: 'num-one', domain: 'colors', term: 'one', emoji: '1️⃣',
    definition: '一(wʌn)', example: 'I have one cat.',
    category: '数字 1-5', relatedIds: ['num-two', 'num-three'],
    difficulty: 1, mnemonicHint: '「万」→ one,世界第一',
  },
  {
    id: 'num-two', domain: 'colors', term: 'two', emoji: '2️⃣',
    definition: '二(tuː)', example: 'Two eyes, two hands.',
    category: '数字 1-5', relatedIds: ['num-one', 'num-three'],
    difficulty: 1, mnemonicHint: '「吐」→ two,伸出两根手指',
  },
  {
    id: 'num-three', domain: 'colors', term: 'three', emoji: '3️⃣',
    definition: '三(θriː)', example: 'Three little pigs.',
    category: '数字 1-5', relatedIds: ['num-two', 'num-four'],
    difficulty: 1, mnemonicHint: '「思瑞」→ three,三只小猪',
  },
  {
    id: 'num-four', domain: 'colors', term: 'four', emoji: '4️⃣',
    definition: '四(fɔːr)', example: 'Four legs on a chair.',
    category: '数字 1-5', relatedIds: ['num-three', 'num-five'],
    difficulty: 1, mnemonicHint: '「佛」→ four,四平八稳',
  },
  {
    id: 'num-five', domain: 'colors', term: 'five', emoji: '5️⃣',
    definition: '五(faɪv)', example: 'Five fingers on a hand.',
    category: '数字 1-5', relatedIds: ['num-four', 'num-six'],
    difficulty: 1, mnemonicHint: '「fai夫」→ five,五指张开击掌',
  },

  // ---- 中级 ----
  {
    id: 'num-six', domain: 'colors', term: 'six', emoji: '6️⃣',
    definition: '六(sɪks)', example: 'Six little ducks.',
    category: '数字 6-10', relatedIds: ['num-five', 'num-seven'],
    difficulty: 2, mnemonicHint: '「息克斯」→ six,与「丝」谐音',
  },
  {
    id: 'num-seven', domain: 'colors', term: 'seven', emoji: '7️⃣',
    definition: '七(ˈsevn)', example: 'Seven days in a week.',
    category: '数字 6-10', relatedIds: ['num-six', 'num-eight'],
    difficulty: 2, mnemonicHint: '「赛文」→ seven,幸运数字',
  },
  {
    id: 'num-eight', domain: 'colors', term: 'eight', emoji: '8️⃣',
    definition: '八(eɪt)', example: 'Eight legs on a spider.',
    category: '数字 6-10', relatedIds: ['num-seven', 'num-nine'],
    difficulty: 2, mnemonicHint: '「诶特」→ eight,数到 8 差不多了',
  },
  {
    id: 'num-nine', domain: 'colors', term: 'nine', emoji: '9️⃣',
    definition: '九(naɪn)', example: 'Nine balloons fly up.',
    category: '数字 6-10', relatedIds: ['num-eight', 'num-ten'],
    difficulty: 2, mnemonicHint: '「奶嗯」→ nine,差一个就十',
  },
  {
    id: 'num-ten', domain: 'colors', term: 'ten', emoji: '🔟',
    definition: '十(ten)', example: 'Count to ten!',
    category: '数字 6-10', relatedIds: ['num-nine', 'num-eleven'],
    difficulty: 2, mnemonicHint: '「腾」→ ten,十全十美',
  },
  {
    id: 'col-pink', domain: 'colors', term: 'pink', emoji: '🩷',
    definition: '粉色(pɪŋk)', example: 'A pink flower.',
    category: '混合颜色 Mixed Colors', relatedIds: ['col-red', 'col-purple'],
    difficulty: 2, mnemonicHint: '「品克」→ pink,像樱花一样',
  },
  {
    id: 'col-orange', domain: 'colors', term: 'orange', emoji: '🟠',
    definition: '橙色(ˈɔːrɪndʒ)', example: 'An orange ball.',
    category: '混合颜色 Mixed Colors', relatedIds: ['col-red', 'col-yellow'],
    difficulty: 2, mnemonicHint: '和「橘子」同一个单词',
  },
  {
    id: 'col-purple', domain: 'colors', term: 'purple', emoji: '🟣',
    definition: '紫色(ˈpɜːrpl)', example: 'Grapes are purple.',
    category: '混合颜色 Mixed Colors', relatedIds: ['col-pink', 'col-blue'],
    difficulty: 2, mnemonicHint: '「破婆」→ purple,像茄子一样',
  },
  {
    id: 'col-brown', domain: 'colors', term: 'brown', emoji: '🟤',
    definition: '棕色(braʊn)', example: 'A brown bear.',
    category: '混合颜色 Mixed Colors', relatedIds: ['col-black', 'col-gray'],
    difficulty: 2, mnemonicHint: '「布朗」→ brown,像巧克力一样',
  },
  {
    id: 'col-gray', domain: 'colors', term: 'gray', emoji: '⚪',
    definition: '灰色(ɡreɪ)', example: 'An elephant is gray.',
    category: '混合颜色 Mixed Colors', relatedIds: ['col-black', 'col-white'],
    difficulty: 2, mnemonicHint: '「glay」→ gray,像阴天一样',
  },

  // ---- 高级 ----
  {
    id: 'col-rainbow', domain: 'colors', term: 'rainbow', emoji: '🌈',
    definition: '彩虹(ˈreɪnboʊ)', example: 'A rainbow has seven colors.',
    category: '描述 Describe', relatedIds: ['col-colorful', 'col-red'],
    difficulty: 3, mnemonicHint: 'rain(雨)+ bow(弓)→ 雨后的弓 = 彩虹',
  },
  {
    id: 'col-colorful', domain: 'colors', term: 'colorful', emoji: '🎨',
    definition: '五彩的(ˈkʌlərfl)', example: 'The garden is colorful.',
    category: '描述 Describe', relatedIds: ['col-rainbow', 'col-pink'],
    difficulty: 3, mnemonicHint: 'color(颜色)+ -ful(充满)→ 充满颜色',
  },
  {
    id: 'num-eleven', domain: 'colors', term: 'eleven', emoji: '1️⃣1️⃣',
    definition: '十一(ɪˈlevn)', example: 'Eleven apples on the tree.',
    category: '数字 11+', relatedIds: ['num-ten', 'num-twelve'],
    difficulty: 3, mnemonicHint: '「诶勒文」→ eleven,十 + 一',
  },
  {
    id: 'num-twelve', domain: 'colors', term: 'twelve', emoji: '1️⃣2️⃣',
    definition: '十二(twelv)', example: 'Twelve months in a year.',
    category: '数字 11+', relatedIds: ['num-eleven', 'num-twenty'],
    difficulty: 3, mnemonicHint: '「特屋哦夫」→ twelve,一年 12 个月',
  },
  {
    id: 'num-twenty', domain: 'colors', term: 'twenty', emoji: '2️⃣0️⃣',
    definition: '二十(ˈtwenti)', example: 'Twenty fingers and toes!',
    category: '数字 11+', relatedIds: ['num-twelve', 'num-ten'],
    difficulty: 3, mnemonicHint: '「吞提」→ twenty,两个十',
  },
];

// ============================================================
// Family & Body 家人与身体
// ============================================================

export const familyConcepts: Concept[] = [
  // ---- 初级 ----
  {
    id: 'fam-mom', domain: 'family', term: 'mom', emoji: '👩',
    definition: '妈妈(mɑːm)', example: 'I love my mom.',
    category: '家人 Family', relatedIds: ['fam-dad', 'fam-baby'],
    difficulty: 1, mnemonicHint: 'mom 就是妈妈,第一个会说的词',
  },
  {
    id: 'fam-dad', domain: 'family', term: 'dad', emoji: '👨',
    definition: '爸爸(dæd)', example: 'Dad is tall.',
    category: '家人 Family', relatedIds: ['fam-mom', 'fam-baby'],
    difficulty: 1, mnemonicHint: 'dad 就是爸爸,短小好记',
  },
  {
    id: 'body-eye', domain: 'family', term: 'eye', emoji: '👁️',
    definition: '眼睛(aɪ)', example: 'I have two eyes.',
    category: '脸部 Face', relatedIds: ['body-ear', 'body-nose'],
    difficulty: 1, mnemonicHint: 'eye 像两只眼睛看着你(左右 e,中间 y 像鼻子)',
  },
  {
    id: 'body-ear', domain: 'family', term: 'ear', emoji: '👂',
    definition: '耳朵(ɪr)', example: 'Rabbits have big ears.',
    category: '脸部 Face', relatedIds: ['body-eye', 'body-nose'],
    difficulty: 1, mnemonicHint: '「耳」的发音就是 ear 开头',
  },
  {
    id: 'body-nose', domain: 'family', term: 'nose', emoji: '👃',
    definition: '鼻子(noʊz)', example: 'My nose is small.',
    category: '脸部 Face', relatedIds: ['body-eye', 'body-mouth'],
    difficulty: 1, mnemonicHint: '「闹死」→ nose,闻到臭味就皱起来',
  },
  {
    id: 'body-hand', domain: 'family', term: 'hand', emoji: '🖐️',
    definition: '手(hænd)', example: 'Wash your hands.',
    category: '身体 Body', relatedIds: ['body-foot', 'body-arm'],
    difficulty: 1, mnemonicHint: '「汉的」→ hand,伸出来打招呼',
  },
  {
    id: 'body-foot', domain: 'family', term: 'foot', emoji: '🦶',
    definition: '脚(fʊt)', example: 'My foot is small.',
    category: '身体 Body', relatedIds: ['body-hand', 'body-leg'],
    difficulty: 1, mnemonicHint: '「扶特」→ foot,站起来走路',
  },
  {
    id: 'body-hair', domain: 'family', term: 'hair', emoji: '💇',
    definition: '头发(her)', example: 'Her hair is long.',
    category: '脸部 Face', relatedIds: ['body-head', 'body-eye'],
    difficulty: 1, mnemonicHint: '「嗨儿」→ hair,长在头顶',
  },

  // ---- 中级 ----
  {
    id: 'fam-brother', domain: 'family', term: 'brother', emoji: '👦',
    definition: '兄弟(ˈbrʌðər)', example: 'My brother is funny.',
    category: '家人 Family', relatedIds: ['fam-sister', 'fam-baby'],
    difficulty: 2, mnemonicHint: '「布拉泽」→ brother,哥哥或弟弟',
  },
  {
    id: 'fam-sister', domain: 'family', term: 'sister', emoji: '👧',
    definition: '姐妹(ˈsɪstər)', example: 'My sister is nice.',
    category: '家人 Family', relatedIds: ['fam-brother', 'fam-baby'],
    difficulty: 2, mnemonicHint: '「西斯特」→ sister,姐姐或妹妹',
  },
  {
    id: 'fam-baby', domain: 'family', term: 'baby', emoji: '👶',
    definition: '宝宝(ˈbeɪbi)', example: 'The baby is sleeping.',
    category: '家人 Family', relatedIds: ['fam-mom', 'fam-dad'],
    difficulty: 2, mnemonicHint: '「贝比」→ baby,软软的小宝贝',
  },
  {
    id: 'body-mouth', domain: 'family', term: 'mouth', emoji: '👄',
    definition: '嘴巴(maʊθ)', example: 'Open your mouth!',
    category: '脸部 Face', relatedIds: ['body-tooth', 'body-nose'],
    difficulty: 2, mnemonicHint: '「毛斯」→ mouth,吃饭说话都靠它',
  },
  {
    id: 'body-tooth', domain: 'family', term: 'tooth', emoji: '🦷',
    definition: '牙齿(tuːθ)', example: 'Brush your teeth!',
    category: '脸部 Face', relatedIds: ['body-mouth'],
    difficulty: 2, mnemonicHint: '「吐丝」→ tooth,一颗小白牙',
  },
  {
    id: 'body-head', domain: 'family', term: 'head', emoji: '🗣️',
    definition: '头(hed)', example: 'Touch your head.',
    category: '脸部 Face', relatedIds: ['body-hair', 'body-eye'],
    difficulty: 2, mnemonicHint: '「害的」→ head,圆圆的脑袋',
  },
  {
    id: 'body-arm', domain: 'family', term: 'arm', emoji: '💪',
    definition: '胳膊(ɑːrm)', example: 'Raise your arm!',
    category: '身体 Body', relatedIds: ['body-hand', 'body-shoulder'],
    difficulty: 2, mnemonicHint: '「啊姆」→ arm,用力一举',
  },
  {
    id: 'body-leg', domain: 'family', term: 'leg', emoji: '🦵',
    definition: '腿(leɡ)', example: 'Stretch your legs.',
    category: '身体 Body', relatedIds: ['body-foot', 'body-arm'],
    difficulty: 2, mnemonicHint: '「来个」→ leg,两条腿跑跑跳跳',
  },

  // ---- 高级 ----
  {
    id: 'fam-grandmother', domain: 'family', term: 'grandmother', emoji: '👵',
    definition: '奶奶/外婆(ˈɡrænmʌðər)', example: 'Grandmother bakes cookies.',
    category: '家人 Family', relatedIds: ['fam-grandfather', 'fam-mom'],
    difficulty: 3, mnemonicHint: 'grand(伟大的)+ mother(妈妈)→ 大妈妈 = 奶奶',
  },
  {
    id: 'fam-grandfather', domain: 'family', term: 'grandfather', emoji: '👴',
    definition: '爷爷/外公(ˈɡrænfɑːðər)', example: 'Grandfather tells stories.',
    category: '家人 Family', relatedIds: ['fam-grandmother', 'fam-dad'],
    difficulty: 3, mnemonicHint: 'grand(伟大的)+ father(爸爸)→ 大爸爸 = 爷爷',
  },
  {
    id: 'fam-cousin', domain: 'family', term: 'cousin', emoji: '🧒',
    definition: '表/堂兄弟姐妹(ˈkʌzn)', example: 'My cousin lives far away.',
    category: '家人 Family', relatedIds: ['fam-brother', 'fam-sister'],
    difficulty: 3, mnemonicHint: '「卡怎」→ cousin,亲戚家的小伙伴',
  },
  {
    id: 'fam-uncle', domain: 'family', term: 'uncle', emoji: '🧔',
    definition: '叔叔/舅舅(ˈʌŋkl)', example: 'Uncle came to visit.',
    category: '家人 Family', relatedIds: ['fam-aunt', 'fam-dad'],
    difficulty: 3, mnemonicHint: '「昂扣」→ uncle,爸爸的兄弟',
  },
  {
    id: 'fam-aunt', domain: 'family', term: 'aunt', emoji: '👩',
    definition: '阿姨/姑妈(ænt)', example: 'Aunt gave me a gift.',
    category: '家人 Family', relatedIds: ['fam-uncle', 'fam-mom'],
    difficulty: 3, mnemonicHint: '「安特」→ aunt,妈妈的姐妹',
  },
  {
    id: 'body-fingers', domain: 'family', term: 'fingers', emoji: '🤞',
    definition: '手指(ˈfɪŋɡərz)', example: 'I have ten fingers.',
    category: '身体 Body', relatedIds: ['body-hand', 'body-arm'],
    difficulty: 3, mnemonicHint: '「分格尔丝」→ fingers,一只手 5 个',
  },
  {
    id: 'body-shoulder', domain: 'family', term: 'shoulder', emoji: '🧍',
    definition: '肩膀(ˈʃoʊldər)', example: 'Put it on my shoulder.',
    category: '身体 Body', relatedIds: ['body-arm', 'body-head'],
    difficulty: 3, mnemonicHint: '「修的」→ shoulder,扛东西用',
  },
  {
    id: 'body-stomach', domain: 'family', term: 'stomach', emoji: '🤱',
    definition: '肚子(ˈstʌmək)', example: 'My stomach is full.',
    category: '身体 Body', relatedIds: ['body-leg', 'body-arm'],
    difficulty: 3, mnemonicHint: '「思他么克」→ stomach,圆圆的小肚子',
  },
];

// ============================================================
// 域 → 概念集合 映射 & 通用查询
// ============================================================

const DOMAIN_CONCEPTS: Record<string, Concept[]> = {
  animals: animalConcepts,
  food: foodConcepts,
  colors: colorConcepts,
  family: familyConcepts,
};

export function getAllConcepts(): Concept[] {
  return Object.values(DOMAIN_CONCEPTS).flat();
}

export function getConceptsByDomain(domainId: string): Concept[] {
  if (domainId === 'all') return getAllConcepts();
  return DOMAIN_CONCEPTS[domainId] || [];
}

export function getConceptById(id: string): Concept | undefined {
  return getAllConcepts().find((c) => c.id === id);
}

export function getCategories(domainId: string): string[] {
  const concepts = getConceptsByDomain(domainId);
  return [...new Set(concepts.map((c) => c.category))];
}

export function getConceptsByFilter(
  domainId: string,
  difficulty: 1 | 2 | 3 | 'all'
): Concept[] {
  const all = getConceptsByDomain(domainId);
  if (difficulty === 'all') return all;
  return all.filter((c) => c.difficulty === difficulty);
}

// ============================================================
// 联想链预设（讲一个小故事串起一组单词）
// ============================================================

export const associationChains: AssociationChain[] = [
  {
    title: '动物园的一天 A Day at the Zoo',
    description: '带着小朋友逛动物园,路上遇见这些动物',
    conceptIds: ['ani-lion', 'ani-tiger', 'ani-elephant', 'ani-monkey', 'ani-giraffe'],
    narrative:
      '想象你走进动物园:先看到威武的 lion → 旁边是身上有条纹的 tiger → 接着遇到大鼻子的 elephant → 爬在树上的 monkey → 最后抬头看见脖子长长的 giraffe',
  },
  {
    title: '美味的早餐 Yummy Breakfast',
    description: '妈妈准备的早餐里都有什么',
    conceptIds: ['food-milk', 'food-bread', 'food-jam', 'food-apple', 'food-juice'],
    narrative:
      '早上起床:倒一杯 milk → 烤两片 bread → 抹上甜甜的 jam → 咬一口 apple → 最后喝一杯 orange juice 开开心心上学去',
  },
  {
    title: '彩虹搜寻 Rainbow Hunt',
    description: '把彩虹里的颜色一个一个找出来',
    conceptIds: ['col-red', 'col-orange', 'col-yellow', 'col-green', 'col-blue', 'col-purple'],
    narrative:
      '雨停了出现彩虹:最上面是 red → 然后 orange → yellow → green → blue → 最下面是 purple,六种颜色都在天上',
  },
  {
    title: '从一数到十 Count to Ten',
    description: '边跳格子边数数',
    conceptIds: ['num-one', 'num-two', 'num-three', 'num-four', 'num-five', 'num-six', 'num-seven', 'num-eight', 'num-nine', 'num-ten'],
    narrative:
      '一只小猴子跳格子:one → two → three → four → five(手指张开)→ six → seven → eight → nine → ten(两只手都张开),跳完数到十',
  },
  {
    title: '我的家人 My Family',
    description: '全家福里有谁',
    conceptIds: ['fam-mom', 'fam-dad', 'fam-brother', 'fam-sister', 'fam-baby', 'fam-grandmother'],
    narrative:
      '照全家福:中间是我,左边是 mom,右边是 dad → 前面站着 brother 和 sister → 怀里抱着 baby → 旁边坐着慈祥的 grandmother',
  },
  {
    title: '我的脸和身体 My Face & Body',
    description: '边指边说,认识自己',
    conceptIds: ['body-head', 'body-eye', 'body-nose', 'body-mouth', 'body-hand', 'body-foot'],
    narrative:
      '从上往下摸:头顶是 head → 看世界的 eye → 闻香味的 nose → 说话的 mouth → 再到会拿东西的 hand → 最后能跑能跳的 foot',
  },
];

// ============================================================
// 知识分块预设（每个子分类为一组）
// ============================================================

export const chunkGroups: ChunkGroup[] = [
  // Animals
  {
    category: '家养动物 Farm',
    description: '在农场里能见到的小动物',
    conceptIds: ['ani-cat', 'ani-dog', 'ani-pig', 'ani-cow', 'ani-duck', 'ani-horse', 'ani-sheep', 'ani-rabbit'],
  },
  {
    category: '野生动物 Wild',
    description: '森林和草原里的动物',
    conceptIds: ['ani-lion', 'ani-tiger', 'ani-bear', 'ani-monkey', 'ani-snake', 'ani-panda', 'ani-elephant', 'ani-giraffe', 'ani-kangaroo', 'ani-crocodile'],
  },
  {
    category: '海洋动物 Sea',
    description: '生活在水里的动物',
    conceptIds: ['ani-fish', 'ani-dolphin', 'ani-penguin'],
  },
  {
    category: '昆虫鸟类 Bugs & Birds',
    description: '会飞的小动物',
    conceptIds: ['ani-bird', 'ani-bee', 'ani-butterfly', 'ani-squirrel'],
  },
  // Food
  {
    category: '水果 Fruits',
    description: '又甜又健康的水果',
    conceptIds: ['food-apple', 'food-banana', 'food-orange', 'food-grape', 'food-strawberry', 'food-watermelon'],
  },
  {
    category: '饮料 Drinks',
    description: '解渴的饮品',
    conceptIds: ['food-milk', 'food-tea', 'food-water', 'food-juice'],
  },
  {
    category: '主食 Staples',
    description: '吃饱肚子的主食',
    conceptIds: ['food-egg', 'food-rice', 'food-bread', 'food-meat', 'food-cheese', 'food-pizza', 'food-soup', 'food-hamburger', 'food-sandwich', 'food-noodles'],
  },
  {
    category: '零食甜点 Snacks',
    description: '甜甜的零食和蔬菜',
    conceptIds: ['food-cake', 'food-jam', 'food-chocolate', 'food-icecream', 'food-vegetables'],
  },
  // Colors & Numbers
  {
    category: '基础颜色 Basic Colors',
    description: '最常见的 6 种颜色',
    conceptIds: ['col-red', 'col-blue', 'col-green', 'col-yellow', 'col-black', 'col-white'],
  },
  {
    category: '混合颜色 Mixed Colors',
    description: '两种颜色混合出来的',
    conceptIds: ['col-pink', 'col-orange', 'col-purple', 'col-brown', 'col-gray'],
  },
  {
    category: '数字 1-5',
    description: '最小的五个数字',
    conceptIds: ['num-one', 'num-two', 'num-three', 'num-four', 'num-five'],
  },
  {
    category: '数字 6-10',
    description: '数到十',
    conceptIds: ['num-six', 'num-seven', 'num-eight', 'num-nine', 'num-ten'],
  },
  {
    category: '数字 11+',
    description: '更大的数字',
    conceptIds: ['num-eleven', 'num-twelve', 'num-twenty'],
  },
  // Family & Body
  {
    category: '家人 Family',
    description: '我的家人',
    conceptIds: ['fam-mom', 'fam-dad', 'fam-brother', 'fam-sister', 'fam-baby', 'fam-grandmother', 'fam-grandfather', 'fam-cousin', 'fam-uncle', 'fam-aunt'],
  },
  {
    category: '脸部 Face',
    description: '脸上的五官',
    conceptIds: ['body-eye', 'body-ear', 'body-nose', 'body-mouth', 'body-tooth', 'body-hair', 'body-head'],
  },
  {
    category: '身体 Body',
    description: '身体的各个部位',
    conceptIds: ['body-hand', 'body-foot', 'body-arm', 'body-leg', 'body-fingers', 'body-shoulder', 'body-stomach'],
  },
];

// ============================================================
// 记忆宫殿场景（小朋友熟悉的地方）
// ============================================================

export const palaceScenes: PalaceScene[] = [
  {
    name: '动物园 The Zoo',
    icon: '🦁',
    description: '周末爸爸妈妈带你去动物园,一路上遇到很多动物',
    locations: [
      { name: '入口大门', visualHint: '想象大门口趴着一只,正在打招呼' },
      { name: '动物喂食区', visualHint: '想象它在栏杆里等着吃胡萝卜' },
      { name: '大象池塘边', visualHint: '想象它正在池塘边喝水' },
      { name: '猴山顶端', visualHint: '想象它站在山顶挥手' },
    ],
  },
  {
    name: '我的家 My Home',
    icon: '🏠',
    description: '温暖的家,每个房间都有不同的东西',
    locations: [
      { name: '厨房餐桌上', visualHint: '想象它摆在早餐的盘子里' },
      { name: '卧室床头', visualHint: '想象它躺在枕头旁边' },
      { name: '客厅沙发', visualHint: '想象它坐在沙发上看电视' },
      { name: '浴室镜子前', visualHint: '想象它在镜子里对你笑' },
    ],
  },
  {
    name: '彩虹天空 Rainbow Sky',
    icon: '🌈',
    description: '雨后的天空,太阳、白云和彩虹',
    locations: [
      { name: '太阳旁边', visualHint: '想象它被阳光照得金灿灿' },
      { name: '白云上面', visualHint: '想象它坐在软软的云朵上' },
      { name: '彩虹桥上', visualHint: '想象它走在七彩桥上' },
      { name: '彩虹尽头', visualHint: '想象它藏在彩虹最下方' },
    ],
  },
  {
    name: '超市 Supermarket',
    icon: '🛒',
    description: '和妈妈一起逛超市,一边推车一边找',
    locations: [
      { name: '水果货架', visualHint: '想象它在水果堆最上面' },
      { name: '冷饮冰柜', visualHint: '想象它冻在冰凉的柜子里' },
      { name: '零食区', visualHint: '想象它装在五颜六色的袋子里' },
      { name: '收银台旁', visualHint: '想象它在结账的小篮子里' },
    ],
  },
  {
    name: '游乐场 Playground',
    icon: '🛝',
    description: '充满笑声的游乐场,有滑梯、秋千、沙坑',
    locations: [
      { name: '滑梯顶端', visualHint: '想象它坐在滑梯最高处等着滑下来' },
      { name: '秋千上', visualHint: '想象它荡秋千笑得很开心' },
      { name: '沙坑里', visualHint: '想象它半埋在沙子里' },
      { name: '跷跷板', visualHint: '想象它坐在跷跷板一头,另一头是你' },
    ],
  },
];

// ============================================================
// 间隔复习默认卡片（所有单词的卡片版本）
// ============================================================

export const defaultCards = getAllConcepts().map((c) => ({
  front: `${c.emoji ? c.emoji + ' ' : ''}${c.term}`,
  back: `${c.definition}${c.example ? '\n\n📝 ' + c.example : ''}${c.mnemonicHint ? '\n\n💡 ' + c.mnemonicHint : ''}`,
  category: c.category,
  difficulty: c.difficulty,
}));

// ============================================================
// 记忆原理说明（每个训练模块的心理学背景）
// ============================================================

export interface PsychPrinciple {
  title: string;
  subtitle: string;
  icon: string;
  theory: string;
  research: string;
  howItWorks: string;
  tips: string[];
  references: string[];
}

export const principles: Record<string, PsychPrinciple> = {
  association: {
    title: '精细化编码',
    subtitle: 'Elaborative Encoding',
    icon: '🧬',
    theory:
      '精细化编码理论(Craik & Lockhart, 1972)认为,记忆的持久性取决于编码时的加工深度。当我们把新单词与已有的图像、故事、情境建立联系时,就形成了更多的「提取线索」,使记忆更容易被回忆起来。',
    research:
      '经典实验:Craik & Tulving (1975)让被试以三种方式加工单词——(1)字体判断(浅加工)(2)押韵判断(中等)(3)语义判断(深加工)。结果深加工组的回忆率是浅加工组的 3 倍以上。',
    howItWorks:
      '本模块呈现一组有故事关联的英语单词(例如「动物园的一天」),引导小朋友用一个小故事把它们串起来。这种主动建构画面的过程就是精细化编码——比反复背单词表有效得多。',
    tips: [
      '越好玩、越夸张的画面越容易记住',
      '把英文单词和熟悉的中文场景或谐音联系起来',
      '让孩子自己编故事——他编的比我们给的更难忘',
      '用第一人称视角:「我」走进动物园、「我」吃早餐',
    ],
    references: [
      'Craik, F.I.M. & Lockhart, R.S. (1972). Levels of processing.',
      'Craik, F.I.M. & Tulving, E. (1975). Depth of processing and the retention of words.',
    ],
  },
  chunking: {
    title: '组块化记忆',
    subtitle: 'Chunking',
    icon: '🧩',
    theory:
      'George Miller (1956)指出,人的工作记忆容量约为 7±2 个组块(chunk)。通过把多个信息单元组织成有意义的类别,我们可以有效扩大记忆容量。对小朋友学词汇尤其重要——一盘散沙远不如井井有条的小抽屉。',
    research:
      '国际象棋大师实验(Chase & Simon, 1973):大师对有意义棋局的记忆远超新手,但对随机布局没有优势。说明专家的优势在于组块——他们把零散元素识别为有意义的模式。',
    howItWorks:
      '本模块让小朋友判断一个单词属于哪一类(水果?饮料?主食?零食?)。这个过程训练「知识图谱」——把零散单词归纳成小抽屉,下次见到新的水果单词也能猜到归哪里。',
    tips: [
      '先学会分类标签,再填具体单词',
      '用颜色或图标给每一类贴标签,视觉化帮助记忆',
      '分错的单词恰好是弱点——重点复习',
      '可以让孩子自己创造新的类别(比如「红色的食物」)',
    ],
    references: [
      'Miller, G.A. (1956). The magical number seven, plus or minus two.',
      'Chase, W.G. & Simon, H.A. (1973). Perception in chess.',
    ],
  },
  palace: {
    title: '位置记忆法',
    subtitle: 'Method of Loci / Memory Palace',
    icon: '🏛️',
    theory:
      '位置记忆法是最古老也最有效的记忆术之一,起源于古希腊。原理是利用人类强大的空间记忆能力——把信息绑定到熟悉空间的具体位置,通过在心里「走一遍」路线来提取记忆。',
    research:
      'Maguire et al. (2003)用 fMRI 扫描世界记忆冠军的大脑,发现他们在记忆时大量激活海马体和空间导航相关区域,证实了记忆宫殿确实利用了空间记忆系统。小朋友的空间想象力非常强,这种方法对他们尤其有效。',
    howItWorks:
      '本模块让孩子把英语单词「放置」在熟悉场景的具体位置(动物园、我家、彩虹天空、超市、游乐场)。通过夸张的视觉联想,把新单词锚定到已有的空间记忆上。',
    tips: [
      '选孩子真正熟悉的场景——越熟练,效果越好',
      '画面要夸张、滑稽、动起来——越好玩越记得牢',
      '每个位置只放一个单词,避免混淆',
      '回忆时按固定顺序「走」一遍,顺序本身也是线索',
      '和爸爸妈妈一起「巡游」自己的记忆宫殿',
    ],
    references: [
      'Maguire, E.A. et al. (2003). Routes to remembering: the brains behind superior memory.',
      'Yates, F.A. (1966). The Art of Memory.',
    ],
  },
  spaced: {
    title: '间隔重复',
    subtitle: 'Spaced Repetition & Testing Effect',
    icon: '📈',
    theory:
      '结合了两大记忆原理:(1) 间隔效应(Ebbinghaus, 1885)——分散在多个时间点的学习远比集中一次有效;(2) 测试效应(Roediger & Karpicke, 2006)——主动回忆比被动复习更能强化长期记忆。本模块使用 SM-2 算法,根据孩子的回忆表现动态安排复习时间。',
    research:
      'Karpicke & Roediger (2008)实验:单纯重读 vs 反复测试。一周后测试组的回忆率 80%,重读组仅 36%。在语言学习中,间隔重复已被证明是长期记忆单词最有效的方法。',
    howItWorks:
      '每张卡片显示英文单词,孩子先想一下中文意思(主动回忆),再翻看答案自评。系统根据评分(忘了→秒答)自动调整下次复习时间——记得越好,间隔越长;忘了就会很快再次出现。',
    tips: [
      '看到英文先在心里念一遍,再翻答案——「想不起来」本身也在练大脑',
      '记不太清就老实点「模糊」,比假装「记得」更有帮助',
      '每天 10 分钟比周末突击 1 小时有效得多',
      '把学过的单词做成新卡片,趁新鲜感还在',
      '搭配故事联想和宫殿法先建立画面,再用间隔复习巩固',
    ],
    references: [
      'Ebbinghaus, H. (1885). Über das Gedächtnis.',
      'Roediger, H.L. & Karpicke, J.D. (2006). Test-enhanced learning.',
      'Wozniak, P.A. & Gorzelanczyk, E.J. (1994). Optimization of repetition spacing (SM-2).',
    ],
  },
};
