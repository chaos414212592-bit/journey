import endingTaishigongImg from '../assets/ending_taishigong.jpg';
import eraFiveEmperorsImg from '../assets/era_five_emperors.jpg';
import eraHanShijiImg from '../assets/era_han_shiji.jpg';
import eraQinChuImg from '../assets/era_qin_chu.jpg';
import eraSpringAutumnImg from '../assets/era_spring_autumn.jpg';
import eraWarringStatesImg from '../assets/era_warring_states.jpg';
import eraXiaShangImg from '../assets/era_xia_shang.jpg';
import eraZhouImg from '../assets/era_zhou.jpg';
import titleScrollImg from '../assets/journey_scroll.jpg';
import type {
  DimensionMeta,
  Ending,
  EraMeta,
  HistoricalEvent,
  Relic,
} from '../types/game';

export const TITLE_SCROLL_IMAGE = titleScrollImg;
export const ENDING_SCROLL_IMAGE = endingTaishigongImg;

export const DIMENSIONS: DimensionMeta[] = [
  {
    key: 'livelihood',
    label: '苍生',
    shortDesc: '黎庶温饱与民间元气',
    lowWarn: '民生凋敝，饿殍渐起',
    highWarn: '富庶失度，兼并暗生',
  },
  {
    key: 'order',
    label: '礼法',
    shortDesc: '礼乐秩序与朝纲法度',
    lowWarn: '纲纪松弛，礼崩乐坏',
    highWarn: '法网严苛，道路以目',
  },
  {
    key: 'martial',
    label: '兵戈',
    shortDesc: '甲胄武备与征伐锋芒',
    lowWarn: '武备废弛，山河失守',
    highWarn: '兵连祸结，白骨露野',
  },
  {
    key: 'spirit',
    label: '史心',
    shortDesc: '行者求真史笔与清醒见证',
    lowWarn: '流言蔽目，渐忘来路',
    highWarn: '直笔过露，易犯时忌',
  },
];

export const ERAS: EraMeta[] = [
  {
    id: 'five_emperors',
    scrollNumber: '卷一',
    title: '五帝本纪',
    shijiSection: '《史记·五帝本纪第一》',
    periodLabel: '约前27世纪 — 前21世纪',
    summary: '远古晨雾初散，篝火照亮阪泉与涿鹿；先民观星授时，尧舜于茅茨土阶间开启天下为公的记忆。',
    accentHex: '#b85d19',
    themeLabel: '玄黄晨曦',
    bannerImage: eraFiveEmperorsImg,
    particleMode: 'embers_dawn',
  },
  {
    id: 'xia_shang',
    scrollNumber: '卷二',
    title: '夏商本纪',
    shijiSection: '《夏本纪第二 · 殷本纪第三》',
    periodLabel: '约前2070年 — 前1046年',
    summary: '大禹疏川导河，九鼎初铸而家天下立；成汤网开三面，殷人于龟甲烈焰间叩问鬼神与天命。',
    accentHex: '#1f6f5c',
    themeLabel: '吉金石绿',
    bannerImage: eraXiaShangImg,
    particleMode: 'bronze_sparks',
  },
  {
    id: 'zhou',
    scrollNumber: '卷三',
    title: '周本纪',
    shijiSection: '《周本纪第四 · 鲁周公世家》',
    periodLabel: '前1046年 — 前771年',
    summary: '牧野鹰扬后，周公制礼作乐；共和元年开启中国信史确切纪年，直至骊山烽火映照宗周落日。',
    accentHex: '#2f5c6e',
    themeLabel: '天青礼玉',
    bannerImage: eraZhouImg,
    particleMode: 'jade_motes',
  },
  {
    id: 'spring_autumn',
    scrollNumber: '卷四',
    title: '春秋世家',
    shijiSection: '《齐太公 · 孔子 · 越王勾践世家》',
    periodLabel: '前770年 — 前453年',
    summary: '王纲解纽而诸侯争霸，管仲尊王攘夷，孔子于乱世风雨中弦歌不辍，勾践苦胆燃起会稽残火。',
    accentHex: '#3b6647',
    themeLabel: '烟雨竹青',
    bannerImage: eraSpringAutumnImg,
    particleMode: 'rain_leaves',
  },
  {
    id: 'warring_states',
    scrollNumber: '卷五',
    title: '战国列传',
    shijiSection: '《商君 · 苏秦 · 廉颇蔺相如 · 刺客列传》',
    periodLabel: '前453年 — 前221年',
    summary: '铁犁与强弩改写山河，商君立木变法，纵横家掉舌千里，长平血冷之后，易水寒风送别孤勇刺客。',
    accentHex: '#a62620',
    themeLabel: '寒铁绯霞',
    bannerImage: eraWarringStatesImg,
    particleMode: 'reed_frost',
  },
  {
    id: 'qin_chu',
    scrollNumber: '卷六',
    title: '秦楚之际',
    shijiSection: '《秦始皇本纪 · 陈涉世家 · 项羽本纪》',
    periodLabel: '前221年 — 前206年',
    summary: '六王毕而四海一，书同文亦伴挟书酷律；大泽乡夜雨惊雷突起，巨鹿渡口破釜沉舟震动天下。',
    accentHex: '#d9822b',
    themeLabel: '骊黑劫火',
    bannerImage: eraQinChuImg,
    particleMode: 'storm_fire',
  },
  {
    id: 'han_shiji',
    scrollNumber: '卷七',
    title: '汉家与太史公',
    shijiSection: '《项羽本纪 · 高祖本纪 · 太史公自序》',
    periodLabel: '前206年 — 前91年',
    summary: '鸿门玉玦与乌江楚歌落幕，长安约法三章归于休养；兰台孤灯下，你将三千年行囊交付太史令司马迁。',
    accentHex: '#b8352a',
    themeLabel: '兰台星汉',
    bannerImage: eraHanShijiImg,
    particleMode: 'star_lanterns',
  },
];

export const RELICS: Relic[] = [
  {
    id: 'relic_fushan_tally',
    name: '釜山合符拓片',
    eraId: 'five_emperors',
    shijiSource: '《史记·五帝本纪》',
    description: '黄帝合符釜山时氏族盟誓的陶木印痕，见证华夏万邦由离散走向会盟的第一缕曙光。',
    symbol: '符',
  },
  {
    id: 'relic_yao_calendar',
    name: '四时星历刻简',
    eraId: 'five_emperors',
    shijiSource: '《史记·五帝本纪》',
    description: '羲和观象授时所刻的仲春星度木简，记录了远古先民顺应四时耕作的智慧。',
    symbol: '历',
  },
  {
    id: 'relic_yu_level',
    name: '大禹准绳木橛',
    eraId: 'xia_shang',
    shijiSource: '《史记·夏本纪》',
    description: '大禹行山表木、疏导九河时留在河滩的测水木橛，犹带黄河泥沙与役夫汗迹。',
    symbol: '禹',
  },
  {
    id: 'relic_shang_oracle',
    name: '殷墟贞卜龟甲',
    eraId: 'xia_shang',
    shijiSource: '《史记·殷本纪》',
    description: '刻有贞人卜问年成与出征卜辞的灼裂龟腹甲，是商代敬畏天命与文字成熟的实证。',
    symbol: '卜',
  },
  {
    id: 'relic_boyi_fern',
    name: '首阳采薇歌简',
    eraId: 'zhou',
    shijiSource: '《史记·伯夷列传》',
    description: '旅人途经首阳山麓录下的孤竹遗歌，叩问天道善恶与乱世气节。',
    symbol: '薇',
  },
  {
    id: 'relic_zhou_rites',
    name: '周礼乐律竹简',
    eraId: 'zhou',
    shijiSource: '《史记·鲁周公世家》',
    description: '洛邑营建时乐官校音留下的钟律竹简，承载着西周礼乐文明的秩序理想。',
    symbol: '礼',
  },
  {
    id: 'relic_gonghe_slip',
    name: '共和元年木牍',
    eraId: 'zhou',
    shijiSource: '《史记·周本纪》',
    description: '刻着“共和元年（前841年）”干支的史官纪年木牍——自此岁始，华夏历史有了确切不移的编年。',
    symbol: '纪',
  },
  {
    id: 'relic_confucius_peg',
    name: '陈蔡弦歌琴轸',
    eraId: 'spring_autumn',
    shijiSource: '《史记·孔子世家》',
    description: '孔子困于陈蔡旷野时赠予过路行者的旧木琴轸，纵绝粮七日而弦歌未绝。',
    symbol: '琴',
  },
  {
    id: 'relic_goujian_bronze',
    name: '会稽青铜剑珌',
    eraId: 'spring_autumn',
    shijiSource: '《史记·越王勾践世家》',
    description: '越人十年生聚期间锻剑崩落的青铜残饰，凝结着隐忍与复仇的寒芒。',
    symbol: '越',
  },
  {
    id: 'relic_shangyang_tally',
    name: '咸阳南门木契',
    eraId: 'warring_states',
    shijiSource: '《史记·商君列传》',
    description: '秦孝公变法之初南门徙木赏五十金的见证书契，标志着法度信用深入秦人骨髓。',
    symbol: '法',
  },
  {
    id: 'relic_yishui_zhu',
    name: '易水变徵筑谱',
    eraId: 'warring_states',
    shijiSource: '《史记·刺客列传》',
    description: '易水白衣送别之晨，你默记下的高渐离击筑曲谱，字里行间皆是凛冽秋风。',
    symbol: '筑',
  },
  {
    id: 'relic_hidden_classics',
    name: '壁中暗藏残简',
    eraId: 'qin_chu',
    shijiSource: '《史记·秦始皇本纪》',
    description: '挟书令火光映红咸阳夜空时，你协助老儒封入土壁的先秦《诗》《书》残篇。',
    symbol: '藏',
  },
  {
    id: 'relic_daze_silk',
    name: '大泽篝火丹帛',
    eraId: 'qin_chu',
    shijiSource: '《史记·陈涉世家》',
    description: '大泽乡苦雨之夜戍卒揭竿时撕下的朱书残帛，回荡着“王侯将相宁有种乎”的呐喊。',
    symbol: '泽',
  },
  {
    id: 'relic_wujiang_halberd',
    name: '乌江渡口残戟',
    eraId: 'han_shiji',
    shijiSource: '《史记·项羽本纪》',
    description: '乌江亭畔江雾散尽后拾得的楚军折戟，铭刻着末路英雄不肯过江东的傲骨。',
    symbol: '楚',
  },
];

export const EVENTS: HistoricalEvent[] = [
  // ==================== 卷一：五帝本纪 ====================
  {
    id: 'fe_1',
    eraId: 'five_emperors',
    yearLabel: '远古初曙 · 涿鹿之野',
    location: '涿鹿山下 · 釜山盟坛',
    witnessRole: '披褐观火旅人',
    title: '涿鹿雾散与釜山合符',
    shijiSource: '《史记·五帝本纪》',
    shijiQuote: '轩辕乃修德振兵，治五气，艺五种，抚万民，度四方……与蚩尤战于涿鹿之野。',
    narrative:
      '你自岁月迷雾中醒来，正立于涿鹿山岗。山下大战初歇，轩辕氏聚各部族首领于釜山合验符契；林间亦有失散的九黎伤者与流离妇孺在寒风中觅食。',
    leftChoice: {
      label: '随史巫登釜山，拓录各部合符盟约',
      stance: '礼序记源',
      effects: { order: 10, martial: 6, spirit: 8, livelihood: -6 },
      outcomeText:
        '你蹲在篝火旁将各族图腾符契逐一拓入木片。万邦始有共主与盟约，但战后荒野的呻吟仍萦绕耳畔。',
      grantRelicId: 'relic_fushan_tally',
    },
    rightChoice: {
      label: '入林分食救治流散部民，暂搁史笔共度荒寒',
      stance: '抚恤苍生',
      effects: { livelihood: 10, spirit: -5, martial: -8, order: -4 },
      outcomeText:
        '你收起竹简替伤者包扎伤口，听他们讲述大雾中的厮杀。帝王霸业之外，最初的民生温度留在你掌心。',
    },
  },
  {
    id: 'fe_2',
    eraId: 'five_emperors',
    yearLabel: '唐尧之世 · 平阳观象台',
    location: '平阳土阶 · 观星高台',
    witnessRole: '随行观星客',
    title: '羲和观象，敬授民时',
    shijiSource: '《史记·五帝本纪》',
    shijiQuote: '乃命羲、和，敬顺昊天，数法日月星辰，敬授民时。',
    narrative:
      '帝尧居于茅茨不剪的土屋中，命羲氏与和氏推算二分二至。农人围在台下等待春播号令，而部落长老争论该先修祭天坛壝，还是先往低洼农田开挖排水沟渠。',
    leftChoice: {
      label: '助羲和校刻星历木简，颁布四时农节',
      stance: '授时立制',
      effects: { order: 9, spirit: 8, livelihood: -5, martial: -6 },
      outcomeText:
        '木简刻成，春分鸟星与仲秋虚星皆有定准。老农捧着节令刻痕欢呼而去，你也藏下一枚星历副简。',
      grantRelicId: 'relic_yao_calendar',
    },
    rightChoice: {
      label: '随农夫下田疏浚春渠，暂缓祭坛劳役',
      stance: '重农息役',
      effects: { livelihood: 10, order: -7, spirit: -6, martial: 4 },
      outcomeText:
        '新渠引来温润春水，禾苗青翠成行。长老虽不满祭仪从简，村落炊烟却比往岁更加绵密。',
    },
  },
  {
    id: 'fe_3',
    eraId: 'five_emperors',
    yearLabel: '虞舜潜耕 · 历山与雷泽',
    location: '历山田埂 · 雷泽渔渡',
    witnessRole: '田间问路客',
    title: '舜耕历山，田渔相让',
    shijiSource: '《史记·五帝本纪》',
    shijiQuote: '舜耕历山，历山之人皆让畔；渔雷泽，雷泽上人皆让居；陶河滨，河滨器皆不苦窳。',
    narrative:
      '行至历山脚下，你见青年重华在田垄间默默退让地界，原本争执斗狠的邻人竟纷纷愧疚效仿。尧的访贤使者正暗中向你这外乡旅人打听重华的言行。',
    leftChoice: {
      label: '向使者举荐重华孝悌谦让，助朝堂选贤定序',
      stance: '举贤定礼',
      effects: { order: 9, martial: 5, livelihood: -5, spirit: -6 },
      outcomeText:
        '使者颔首记下你的举荐。不久，草泽布衣被推举至庙堂，淳朴谦让之风吹遍四野。',
    },
    rightChoice: {
      label: '不涉庙堂举荐，留在河滨考证陶工制器良窳',
      stance: '淡泊考工',
      effects: { livelihood: 8, spirit: 8, order: -7, martial: -5 },
      outcomeText:
        '你抚摸河滨厚实不裂的陶器，记下器物良窳与民生丰歉的关系，远离了权柄交接的喧嚣。',
    },
  },
  {
    id: 'fe_4',
    eraId: 'five_emperors',
    yearLabel: '尧舜之交 · 河洛大水初起',
    location: '平阳祖庙 · 洪水漫滩',
    witnessRole: '渡口听议人',
    title: '天下为公与洪水警讯',
    shijiSource: '《史记·五帝本纪》',
    shijiQuote: '尧知子丹朱之不肖，不足授天下，于是乃权授舜。授舜，则天下得其利而丹朱病。',
    narrative:
      '九年大水漫过平原，百姓栖于丘陵。庙堂之上，帝尧摒弃骄纵之子丹朱而禅位于舜；丹朱旧部暗怀不平，而远方治水工地正急需壮丁与粮秣。',
    leftChoice: {
      label: '随治水征召队北上筑堤，先救眉睫水患',
      stance: '投身公义',
      effects: { livelihood: 8, order: 8, martial: -5, spirit: -6 },
      outcomeText:
        '禅让诏令平息了诸部猜忌，九州之力汇往河滩。你在泥泞中看见一个名叫“禹”的青年正握着木橛迎风而立。',
    },
    rightChoice: {
      label: '走访丹朱旧邑，记录禅让背后失意者的私语',
      stance: '兼听幽微',
      effects: { spirit: 10, martial: 8, order: -8, livelihood: -6 },
      outcomeText:
        '你在竹简背面写下权力更迭中隐秘的不甘——原来“大同”之下，亦伏着日后“家天下”的暗流。',
    },
  },

  // ==================== 卷二：夏商本纪 ====================
  {
    id: 'xs_1',
    eraId: 'xia_shang',
    yearLabel: '大禹治水 · 居外十三年',
    location: '伊阙河口 · 涂山村外',
    witnessRole: '河工同行旅人',
    title: '劳身焦思，三过家门',
    shijiSource: '《史记·夏本纪》',
    shijiQuote: '禹伤先人父鲧功之不成受诛，乃劳身焦思，居外十三年，过家门不敢入。',
    narrative:
      '暴雨初歇，小腿磨尽毛发的禹拄着耒耜走过自家茅屋，屋内传来初生婴儿的啼哭，他却只向门内望了一眼便转身奔赴决口。身边疲惫的河工几欲倒下。',
    leftChoice: {
      label: '拾起准绳随禹丈量水势，记录“疏而不障”之法',
      stance: '师法自然',
      effects: { order: 8, spirit: 7, livelihood: -5, martial: -6 },
      outcomeText:
        '水顺河床东归大海，九州桑土既蚕。禹临别赠你一枚测水木橛，令后人勿忘治水如治民，宜疏不宜塞。',
      grantRelicId: 'relic_yu_level',
      echoBonus: {
        relicId: 'relic_yao_calendar',
        extraText: '你取出《四时星历刻简》核对汛期星象，助河工避开秋汛洪峰，沿岸百姓多活无数！',
        extraEffects: { livelihood: 6, spirit: 3 },
      },
    },
    rightChoice: {
      label: '替禹向屋中妻儿送去干粮，并安抚力竭役夫',
      stance: '体恤人情',
      effects: { livelihood: 10, spirit: -5, order: -6, martial: 4 },
      outcomeText:
        '涂山氏隔门向你致谢，河工们饮过热汤后重振气力。宏大功业背后的人伦微光，被你温存守护。',
    },
  },
  {
    id: 'xs_2',
    eraId: 'xia_shang',
    yearLabel: '夏启践祚 · 钧台享诸侯',
    location: '阳城钧台 · 甘泽战后',
    witnessRole: '台下观礼客',
    title: '九鼎初铸，禅让终章',
    shijiSource: '《史记·夏本纪》',
    shijiQuote: '益让帝禹之子启，而辟居箕山之阳……禹子启贤，天下属意焉……诸侯皆去益而朝启。',
    narrative:
      '禹崩之后，诸侯背弃伯益而拥戴夏启。钧台之上青铜九鼎熠熠生辉，不服王命的有扈氏已在甘泽被大军讨灭，“公天下”自此化作世代相承的“家天下”。',
    leftChoice: {
      label: '赴甘泽战场凭吊阵亡士卒，直书王权兵威之始',
      stance: '冷眼观变',
      effects: { martial: 9, spirit: 9, order: -7, livelihood: -7 },
      outcomeText:
        '战车辙印深嵌黄土，《甘誓》的杀伐之音取代了昔日揖让。你在简上写下世袭王朝的第一道血痕。',
    },
    rightChoice: {
      label: '登钧台描摹九州贡鼎，顺应定分止争之新礼',
      stance: '顺时重礼',
      effects: { order: 10, livelihood: 6, spirit: -7, martial: -4 },
      outcomeText:
        '九鼎铸山川神奸之象，诸侯奉贡不敢轻起战端，中原在新的宗法秩序下迎来了数代安宁。',
    },
  },
  {
    id: 'xs_3',
    eraId: 'xia_shang',
    yearLabel: '成汤革夏 · 商亳郊野',
    location: '商丘林泽 · 鸣条前夜',
    witnessRole: '泽畔行脚客',
    title: '成汤解网，网开三面',
    shijiSource: '《史记·殷本纪》',
    shijiQuote: '汤出，见野张网四面，祝曰：“自天下四方皆入吾网。”汤曰：“嘻，尽之矣！”乃去其三面。',
    narrative:
      '夏桀暴虐，百姓指日而咒。你在商郊偶遇商汤命猎人撤去三面猎网，只留一面任鸟兽去留；随行的庖厨出身名相伊尹正整顿军粮，准备会盟诸侯伐夏。',
    leftChoice: {
      label: '赞叹仁德泽及禽兽，随商师抚慰沿途农人',
      stance: '仁心感召',
      effects: { livelihood: 10, order: 6, martial: -7, spirit: -5 },
      outcomeText:
        '汉南四十国闻风归附：“汤德至矣，及禽兽！”夏桀众叛亲离，王朝更替竟未令农时久废。',
    },
    rightChoice: {
      label: '向伊尹请教治国兵粮实策，并随贞人观甲骨卜辞',
      stance: '稽考天命',
      effects: { martial: 9, order: -4, spirit: 8, livelihood: -7 },
      outcomeText:
        '灼烧龟甲发出清脆裂响——“吉”。贞人将刻有卜辞的龟甲赠你，让你窥见殷人神权与兵威交织的国脉。',
      grantRelicId: 'relic_shang_oracle',
    },
  },
  {
    id: 'xs_4',
    eraId: 'xia_shang',
    yearLabel: '殷商季世 · 朝歌鹿台',
    location: '朝歌城外 · 巨桥粮仓',
    witnessRole: '夜宿驿亭旅人',
    title: '鹿台积财与微子之叹',
    shijiSource: '《史记·殷本纪》',
    shijiQuote: '厚赋税以实鹿台之钱，而盈巨桥之粟……百姓怨望而诸侯有畔者，于是纣乃重刑辟，有炮烙之法。',
    narrative:
      '朝歌城内鹿台高耸入云，酒肉笙歌彻夜不息；城外运粮民夫衣衫褴褛，箕子佯狂为奴，微子抱祭器痛哭欲去。西方岐山之下，周人的旌旗已在晨风中猎猎作响。',
    leftChoice: {
      label: '暗助逃亡役夫渡河西去，隐去行迹敛锋避祸',
      stance: '悲悯救民',
      effects: { livelihood: 9, spirit: -6, order: -8, martial: 5 },
      outcomeText:
        '夜雾掩护下数十名役夫脱险西奔。你抹去泥地足迹，明白暗世之中活着见证比逞一时口舌更重。',
    },
    rightChoice: {
      label: '访微子记录殷商旧礼礼器，存一代衣冠遗制',
      stance: '存礼护器',
      effects: { order: 10, spirit: 7, livelihood: -7, martial: -4 },
      outcomeText:
        '微子含泪将商祀谱系口授于你。大厦将倾之际，至少殷人的礼器法度未随烈火一同湮灭。',
    },
  },

  // ==================== 卷三：周本纪 ====================
  {
    id: 'zh_1',
    eraId: 'zhou',
    yearLabel: '武王伐纣 · 孟津与首阳',
    location: '孟津渡口 · 首阳山道',
    witnessRole: '军前旁观客',
    title: '牧野鹰扬与孤竹叩马',
    shijiSource: '《史记·伯夷列传》',
    shijiQuote: '武王东伐纣，伯夷、叔齐叩马而谏曰：“父死不葬，爰及干戈，可谓孝乎？以臣弑君，可谓仁乎？”',
    narrative:
      '八百诸侯渡河伐纣，战车如林。道旁忽有两位白发老者伯夷、叔齐拦马苦谏，斥责以暴易暴；卫士拔剑欲斩，姜太公急忙抬手制止，命人搀扶离去。',
    leftChoice: {
      label: '随周师疾驱牧野，见证甲子日黎明天命鼎革',
      stance: '顺应革故',
      effects: { martial: 10, livelihood: 7, order: -5, spirit: -7 },
      outcomeText:
        '牧野晨光中殷卒倒戈，鹿台火起，暴政终结。周武王散鹿台之钱、发巨桥之粟，万民欢呼。',
    },
    rightChoice: {
      label: '追随伯夷叔齐至首阳山，录下乱世孤高的《采薇》绝唱',
      stance: '叩问天道',
      effects: { spirit: 10, order: 6, martial: -9, livelihood: -5 },
      outcomeText:
        '山风凄清，二老宁采薇而食不食周粟。你握着《采薇》歌简良久无言——胜者之外，史书亦当为义士留白。',
      grantRelicId: 'relic_boyi_fern',
    },
  },
  {
    id: 'zh_2',
    eraId: 'zhou',
    yearLabel: '成康之际 · 洛邑明堂',
    location: '洛邑新都 · 礼乐学宫',
    witnessRole: '采诗游学人',
    title: '周公吐哺，制礼作乐',
    shijiSource: '《史记·鲁周公世家》',
    shijiQuote: '我一沐三捉发，一饭三吐哺，起以待士，犹恐失天下之贤人。',
    narrative:
      '天下初定，周公旦营建洛邑，分封诸侯，定宗法、制礼乐，更派采诗官往民间收集风谣。你在学宫门外见周公挽着湿发亲自迎客，席间贤士争论礼制宽严。',
    leftChoice: {
      label: '献上民间风谣，劝以礼乐教化、轻刑简政为先',
      stance: '礼乐润民',
      effects: { order: 9, livelihood: 8, martial: -8, spirit: 5 },
      outcomeText:
        '钟磬雅乐回荡明堂，“成康之治”刑措四十余年不用。乐官赠你一卷校音竹简以为留念。',
      grantRelicId: 'relic_zhou_rites',
    },
    rightChoice: {
      label: '随受封诸侯远赴边鄙，协理拓土戍边与车甲实务',
      stance: '经略四方',
      effects: { martial: 10, order: 6, livelihood: -7, spirit: -6 },
      outcomeText:
        '齐鲁燕晋藩屏四方，车马甲兵井然有序。封建诸侯拱卫王室的格局，将在未来数百年间深刻塑造华夏。',
    },
  },
  {
    id: 'zh_3',
    eraId: 'zhou',
    yearLabel: '共和元年 · 公元前841年',
    location: '镐京国门 · 渭水之畔',
    witnessRole: '街巷闻变客',
    title: '道路以目与共和行政',
    shijiSource: '《史记·周本纪》',
    shijiQuote: '王怒，得卫巫，使监谤者，以告则杀之。国人莫敢言，道路以目……召公、周公二相行政，号曰“共和”。',
    narrative:
      '周厉王垄断山林川泽之利，又派卫巫捕杀议论朝政者，镐京街头人们只能交换眼神而不敢开口。终至国人操戈暴动，厉王奔彘，召公“防民之口，甚于防川”之言犹在耳畔。',
    leftChoice: {
      label: '与太史官共刻“共和元年”木牍，确立信史确切纪年',
      stance: '秉笔立纪',
      effects: { spirit: 11, order: 8, martial: -6, livelihood: -4 },
      outcomeText:
        '公元前841年的干支郑重刻入木牍！自此岁起，华夏历史告别模糊传说，拥有了岁岁相连的精确编年。',
      grantRelicId: 'relic_gonghe_slip',
      echoBonus: {
        relicId: 'relic_fushan_tally',
        extraText: '你抚摸行囊中的《釜山合符拓片》，自黄帝至共和千余载世系脉络豁然贯通，史心大振！',
        extraEffects: { spirit: 5, order: 3 },
      },
    },
    rightChoice: {
      label: '随召公开山泽禁令，帮城郊平民重拾樵采渔猎',
      stance: '弛禁纾困',
      effects: { livelihood: 10, order: -5, martial: 4, spirit: -6 },
      outcomeText:
        '山泽重开，妇孺欢笑着背回柴薪与鲜鱼。“防民之口甚于防川”的古训，自此成为历代治乱的警钟。',
    },
  },
  {
    id: 'zh_4',
    eraId: 'zhou',
    yearLabel: '西周落日 · 前771年',
    location: '骊山烽燧 · 洛阳东道',
    witnessRole: '护简东行客',
    title: '骊山烽火，周室东迁',
    shijiSource: '《史记·周本纪》',
    shijiQuote: '褒姒不好笑，幽王欲其笑万方，故不笑。幽王为烽燧大鼓，有寇至则举烽火。诸侯悉至，至而无寇，褒姒乃大笑。',
    narrative:
      '骊山烽火屡次戏弄诸侯，待犬戎铁骑真正踏破镐京时，烽烟孤起而救兵不至。废墟烟尘中，秦襄公护送平王东迁洛邑，王室威严一落千丈，礼乐车队在泥泞中艰难前行。',
    leftChoice: {
      label: '协助老史官抢救宗周典籍东迁，守护文脉火种',
      stance: '护卷东行',
      effects: { spirit: 8, order: 7, martial: -8, livelihood: -5 },
      outcomeText:
        '宗庙残破，《黍离》悲歌，但箱箧中的典册总算随车队抵达洛邑，为即将到来的百家争鸣留下根基。',
    },
    rightChoice: {
      label: '随秦人戍卒殿后拒敌，投身军旅观察西部尚武之风',
      stance: '观势秦风',
      effects: { martial: 11, livelihood: -6, order: -5, spirit: -5 },
      outcomeText:
        '秦卒高唱“岂曰无衣，与子同袍”浴血殿后。秦襄公始列为诸侯——谁能料到五百年后一统天下的种子已在此刻埋下？',
    },
  },

  // ==================== 卷四：春秋世家 ====================
  {
    id: 'sa_1',
    eraId: 'spring_autumn',
    yearLabel: '齐桓称霸 · 前651年葵丘',
    location: '临淄市井 · 葵丘盟坛',
    witnessRole: '列国行商旅人',
    title: '仓廪知礼，尊王攘夷',
    shijiSource: '《史记·管晏列传》',
    shijiQuote: '管仲既任政相齐，以区区之齐在海滨，通货积财，富国强兵，与俗同好恶。故其称曰：“仓廪实而知礼节，衣食足而知荣辱。”',
    narrative:
      '周天子势微，齐桓公任用曾一箭射中自己带钩的管仲为相，通渔盐之利而九合诸侯。你在葵丘会盟外围看见诸侯歃血立约：“毋曲防，毋遏籴”，严禁以邻为壑、断绝粮道。',
    leftChoice: {
      label: '入临淄考察官山海、通渔盐之策，投身富民实政',
      stance: '通商裕民',
      effects: { livelihood: 10, order: 6, martial: -5, spirit: -6 },
      outcomeText:
        '临淄车毂击、人肩摩，百姓衣食丰足而后礼节自生。管仲“与俗同好恶”的治术令你叹服。',
      echoBonus: {
        relicId: 'relic_zhou_rites',
        extraText: '你对照《周礼乐律竹简》，见证管仲于旧礼之外融通工商新政，礼法与民生相得益彰！',
        extraEffects: { order: 4, livelihood: 3 },
      },
    },
    rightChoice: {
      label: '赴葵丘盟坛直录霸主以武力维系盟约的得失',
      stance: '审视霸道',
      effects: { martial: 8, order: 7, livelihood: -6, spirit: 7 },
      outcomeText:
        '“尊王攘夷”虽暂保中原免受战火，但霸主凭实力号令天下的先例一开，王道终究难返旧日。',
    },
  },
  {
    id: 'sa_2',
    eraId: 'spring_autumn',
    yearLabel: '孔子周游 · 前489年陈蔡之间',
    location: '陈蔡旷野 · 破庙避雨处',
    witnessRole: '同宿避兵旅人',
    title: '厄于陈蔡，弦歌不辍',
    shijiSource: '《史记·孔子世家》',
    shijiQuote: '孔子迁于蔡三岁，吴伐陈。楚救陈，军于城父。闻孔子在陈蔡之间，楚使人聘孔子。孔子将往拜礼，陈蔡大夫谋……乃相与发徒役围孔子于野。不得行，绝粮。',
    narrative:
      '兵荒马乱的旷野中，六旬老人仲尼与弟子被围绝粮七日，从者病莫能兴，子路亦面带愠色发问：“君子亦有穷乎？”老夫子却坦然微笑，抚琴讲诵弦歌不衰。',
    leftChoice: {
      label: '倾囊分出旅途干粮，静听夫子论“君子固穷”',
      stance: '守道崇文',
      effects: { spirit: 10, order: 9, martial: -8, livelihood: -5 },
      outcomeText:
        '琴音穿透凄风苦雨。临别时弟子赠你一枚旧木琴轸——礼崩乐坏之世，正是这缕不绝弦歌守住了华夏仁心。',
      grantRelicId: 'relic_confucius_peg',
    },
    rightChoice: {
      label: '替困守师生探查突围小径，劝其早避乱邦锋芒',
      stance: '济困求全',
      effects: { livelihood: 8, spirit: -6, order: -5, martial: 5 },
      outcomeText:
        '你引楚国接应使者穿林而来，解了陈蔡之围。望着牛车远去的背影，你深知乱世容不下一张安静的书桌。',
    },
  },
  {
    id: 'sa_3',
    eraId: 'spring_autumn',
    yearLabel: '吴越争锋 · 前494年—前473年',
    location: '会稽山城 · 越国锻坊',
    witnessRole: '江南游历客',
    title: '苦身焦思，卧薪尝胆',
    shijiSource: '《史记·越王勾践世家》',
    shijiQuote: '越王勾践反国，乃苦身焦思，置胆于坐，坐卧即仰胆，饮食亦尝胆也，曰：“女忘会稽之耻邪？”身自耕作，夫人自织。',
    narrative:
      '你在江南水乡见越王勾践亲自扶犁耕作，席悬苦胆，举国上下十年生聚、十年教训；谋臣范蠡暗中向你感叹：“飞鸟尽，良弓藏；越王为人长颈鸟喙，可与共患难，不可与共乐。”',
    leftChoice: {
      label: '入锻坊与农舍记录越人励精图治、上下同欲之烈',
      stance: '观其自强',
      effects: { martial: 11, livelihood: -4, order: 5, spirit: -6 },
      outcomeText:
        '三千越甲终吞强吴！铸剑师赠你一枚青铜剑珌，那冰冷锋芒既能雪耻复国，亦潜藏着兔死狗烹的寒意。',
      grantRelicId: 'relic_goujian_bronze',
    },
    rightChoice: {
      label: '送范蠡扁舟泛五湖，记下急流勇退的千古明哲',
      stance: '达观知止',
      effects: { spirit: 9, livelihood: 8, martial: -8, order: -4 },
      outcomeText:
        '五湖烟水浩渺，范蠡散尽家财飘然而去，独文种留朝终赐剑自尽。你在简上深深记下这盛名之下的进退之道。',
    },
  },
  {
    id: 'sa_4',
    eraId: 'spring_autumn',
    yearLabel: '春秋终局 · 前403年',
    location: '晋阳城下 · 洛邑册命道',
    witnessRole: '驿道观诏人',
    title: '三家分晋，战国启幕',
    shijiSource: '《史记·晋世家》',
    shijiQuote: '周威烈王二十三年，九鼎震。命韩、魏、赵为诸侯……魏武侯、韩哀侯、赵敬侯灭晋后而三分其地。',
    narrative:
      '洛邑九鼎无故自震！韩、赵、魏三家大夫瓜分百年晋国，周天子非但不能讨伐，反而正式赐命三家为诸侯。旧日贵族讲求“不鼓不成列”的春秋礼战彻底谢幕，兼并狂飙扑面而来。',
    leftChoice: {
      label: '直书“九鼎震而名分崩”，反思礼法防线失守之源',
      stance: '守礼警世',
      effects: { order: 8, spirit: 8, martial: -6, livelihood: -5 },
      outcomeText:
        '大夫篡夺诸侯而天子追认，旧秩序的最后一道藩篱轰然倒塌。你的直笔为后世治史者标定了时代分水岭。',
    },
    rightChoice: {
      label: '入三晋新邑协助农人开垦荒地，顺应选贤新风',
      stance: '察变求新',
      effects: { livelihood: 8, martial: 8, order: -9, spirit: -6 },
      outcomeText:
        '打破世卿世禄后，寒门士子与李悝、吴起之辈纷纷登台。一个更残酷也更具活力的战国时代拉开了帷幕。',
    },
  },

  // ==================== 卷五：战国列传 ====================
  {
    id: 'ws_1',
    eraId: 'warring_states',
    yearLabel: '秦孝公三年 · 前359年',
    location: '栎阳与咸阳 · 国都南门',
    witnessRole: '市门围观旅人',
    title: '南门立木，商君变法',
    shijiSource: '《史记·商君列传》',
    shijiQuote: '令既具，未布，恐民之不信，已乃立三丈之木于国都市南门，募民有能徙置北门者予十金。民怪之，莫敢徙。复曰“能徙者予五十金”。有一人徙之，辄予五十金，以明不欺。',
    narrative:
      '秦国南门竖起三丈高的木柱，卫鞅悬赏五十金招募扛木至北门者。围观百姓交头接耳无人敢信，直到一名壮汉扛木北去当场获赏五十金！新法随即雷厉风行：奖励耕织军功，亦行严酷连坐。',
    leftChoice: {
      label: '记下“立木建信”契约，赞许军功爵打破贵族垄断',
      stance: '尚法强国',
      effects: { order: 11, martial: 10, livelihood: -6, spirit: -6 },
      outcomeText:
        '行法十年，秦民大悦，道不拾遗，山无盗贼，怯于私斗而勇于公战！你收好南门木契，亦预见严法反噬之日。',
      grantRelicId: 'relic_shangyang_tally',
    },
    rightChoice: {
      label: '走访被连坐重刑震慑的乡邻，忧心严刑少恩之弊',
      stance: '省察酷法',
      effects: { spirit: 9, livelihood: 7, order: -8, martial: -5 },
      outcomeText:
        '渭水曾因论法受刑者而染红。你提前在简末批注：法能速强其国，然刻薄少恩，恐终难长久安民。',
    },
  },
  {
    id: 'ws_2',
    eraId: 'warring_states',
    yearLabel: '战国纵横 · 前333年—前311年',
    location: '洹水盟坛 · 函谷关道',
    witnessRole: '茶肆听辩客',
    title: '佩印六国，合纵连横',
    shijiSource: '《史记·苏秦列传》',
    shijiQuote: '苏秦为从约长，并相六国。北报赵王，乃行过洛阳，车骑辎重，诸侯各发使送之甚众，拟于王者……秦兵不敢窥函谷关十五年。',
    narrative:
      '洛阳驿道上苏秦车骑浩荡，佩六国相印合纵抗秦，令函谷关十五年不开兵端；不数年，张仪又入各国游说连横，凭三寸不烂之舌拆散盟约。天下安危仿佛系于纵横家一席谈笑之间。',
    leftChoice: {
      label: '赞许合纵止戈之效，留在关东农庄共享十五年安宁',
      stance: '合纵息兵',
      effects: { livelihood: 9, order: 7, martial: -9, spirit: -5 },
      outcomeText:
        '函谷关外麦浪翻滚，关东黎庶得享十五载免于秦兵之苦，纵使六国同床异梦，片刻和平亦弥足珍贵。',
    },
    rightChoice: {
      label: '勘破纵横家朝秦暮楚之诈，直书列国各怀私利之实',
      stance: '洞见虚实',
      effects: { spirit: 10, martial: 7, order: -8, livelihood: -5 },
      outcomeText:
        '“天下熙熙，皆为利来。”你冷眼看穿盟誓不过权宜之计，六国互噬，终将为虎狼之秦各个击破。',
    },
  },
  {
    id: 'ws_3',
    eraId: 'warring_states',
    yearLabel: '长平之战 · 前260年秋',
    location: '上党长平谷 · 丹水河畔',
    witnessRole: '战后寻访旅人',
    title: '纸上谈兵与长平遗恨',
    shijiSource: '《史记·白起王翦列传》',
    shijiQuote: '括军败，卒四十万人降武安君。武安君计曰：“前秦已拔上党，上党民不乐为秦而归赵。赵卒反覆，非尽杀之，恐为乱。”乃挟诈而尽坑杀之，遗其小者二百四十人归赵。',
    narrative:
      '丹水呜咽，秋雨冲刷着长平山谷。赵括空谈父书致大军断粮四十余日，四十万降卒竟在一夜间遭白起坑杀，仅两百四十名年幼小卒被放归报信。邯郸城内家家缟素，哭声震野。',
    leftChoice: {
      label: '护送幸存少年归赵，掩埋白骨并录下兵凶战危之痛',
      stance: '吊古怜生',
      effects: { livelihood: 8, spirit: 9, martial: -10, order: -3 },
      outcomeText:
        '你搀扶发抖的少年走过太行山道，将阵亡同乡名姓一一刻简。兵者凶器，这一夜丹水之痛永载史册。',
      echoBonus: {
        relicId: 'relic_yu_level',
        extraText: '你以《大禹准绳木橛》在山洪冲刷处筑土护冢，令山谷遗骨免遭秋水漂没，悲悯之心感召行路之人。',
        extraEffects: { livelihood: 4, order: 3 },
      },
    },
    rightChoice: {
      label: '入邯郸协助城防募兵，亲历平原君散家财死守孤城',
      stance: '慷慨同仇',
      effects: { martial: 10, order: 7, livelihood: -8, spirit: -6 },
      outcomeText:
        '绝境中的赵人并未屈膝，李同率三千死士赴敌，联合魏楚援军竟在邯郸城下挡住了不可一世的秦师！',
    },
  },
  {
    id: 'ws_4',
    eraId: 'warring_states',
    yearLabel: '秦王政二十年 · 前227年',
    location: '易水渡口 · 咸阳宫阶下',
    witnessRole: '渡口白衣送行人',
    title: '风萧萧兮，易水寒歌',
    shijiSource: '《史记·刺客列传》',
    shijiQuote: '太子及宾客知其事者，皆白衣冠以送之。至易水上，既祖，取道。高渐离击筑，荆轲和而歌，为变徵之声，士皆垂泪涕泣。又前而为歌曰：“风萧萧兮易水寒，壮士一去兮不复还！”',
    narrative:
      '易水秋霜如雪，太子丹与宾客尽穿白衣白冠。高渐离击筑悲鸣，荆轲捧督亢地图与樊於期首级仰天高歌，怒目圆睁登车西去，终不顾反。你立在芦苇丛旁，指尖颤动。',
    leftChoice: {
      label: '默记高渐离变徵筑谱，铭刻明知不可为而为之的侠骨',
      stance: '记侠存义',
      effects: { spirit: 10, martial: 7, order: -9, livelihood: -4 },
      outcomeText:
        '图穷匕见虽未竟功，咸阳殿上的惊雷却让天下记住了匹夫不屈之志。这卷易水筑谱被你贴身珍藏。',
      grantRelicId: 'relic_yishui_zhu',
    },
    rightChoice: {
      label: '护送燕地百姓早作避兵之计，敛迹山林暂避秦锋',
      stance: '理性悲悯',
      effects: { livelihood: 9, order: 6, martial: -8, spirit: -6 },
      outcomeText:
        '刺秦激怒秦王政，王翦大军旋即踏破蓟城。你引几户燕民南避山中，目送六国最后一道残阳沉入地平线。',
    },
  },

  // ==================== 卷六：秦楚之际 ====================
  {
    id: 'qc_1',
    eraId: 'qin_chu',
    yearLabel: '秦始皇二十六年 · 前221年',
    location: '咸阳驰道 · 泰山封禅路',
    witnessRole: '驰道行旅人',
    title: '六王毕，车同轨书同文',
    shijiSource: '《史记·秦始皇本纪》',
    shijiQuote: '分天下以为三十六郡，郡置守、尉、监。更名民曰“黔首”。大酺。收天下兵，聚之咸阳，销以为钟鐻，金人十二……一法度衡石丈尺。车同轨。书同文字。',
    narrative:
      '五百年诸侯混战终告结束！你行走在宽阔笔直的秦驰道上，车轮轨距天下一统，市集度量衡与小篆文字再无隔阂；然而道旁北筑长城、南戍岭南的黔首征夫亦络绎不绝，面色枯槁。',
    leftChoice: {
      label: '采录小篆字范与郡县新制，顺应大一统法度气象',
      stance: '记功制度',
      effects: { order: 11, martial: 6, livelihood: -8, spirit: -5 },
      outcomeText:
        '书同文令万里华夏天涯若邻，郡县制奠定后世两千年格局，只是帝国的车轮正越转越急。',
      echoBonus: {
        relicId: 'relic_shangyang_tally',
        extraText: '你对比行囊中的《咸阳南门木契》，看清自孝公变法至始皇一统六世余烈的历史逻辑，洞若观火！',
        extraEffects: { spirit: 5, livelihood: 3 },
      },
    },
    rightChoice: {
      label: '与北上修筑长城的役夫同宿，私录民间劳役重负',
      stance: '体察民力',
      effects: { livelihood: 9, spirit: 8, order: -8, martial: -5 },
      outcomeText:
        '篝火边役夫唱着思乡苦调：阿房宫、骊山陵、万里塞垣同时并举，天下的民力已如绷至极限的弓弦。',
    },
  },
  {
    id: 'qc_2',
    eraId: 'qin_chu',
    yearLabel: '秦始皇三十四年 · 前213年',
    location: '咸阳书肆 · 鲁地旧宅夜',
    witnessRole: '夜行护书客',
    title: '挟书酷律，火映残简',
    shijiSource: '《史记·秦始皇本纪》',
    shijiQuote: '非秦记皆烧之。非博士官所职，天下敢有藏《诗》、《书》、百家语者，悉诣守、尉杂烧之。有敢偶语《诗》、《书》者弃市。以古非今者族。',
    narrative:
      '李斯奏请禁私学，郡县官署前竹简堆成高山，熊熊烈火吞噬着列国史记与百家典籍。深夜细雨中，一位白发老儒抱着几卷先秦《尚书》与《诗》叩响你的房门，乞求协助封藏。',
    leftChoice: {
      label: '冒死助老儒凿壁藏简，在行囊夹层抄存列国佚史',
      stance: '冒险存真',
      effects: { spirit: 11, livelihood: -4, order: -10, martial: 4 },
      outcomeText:
        '泥灰封住夹壁，微弱灯火下你抄完最后一页残篇。烈火能焚竹木，却烧不尽人心深处的记忆。',
      grantRelicId: 'relic_hidden_classics',
      echoBonus: {
        relicId: 'relic_confucius_peg',
        extraText: '老儒认出你囊中的《陈蔡弦歌琴轸》，热泪盈眶，将孔壁古文秘本尽数托付，免去巡卒盘查之险！',
        extraEffects: { order: 6, livelihood: 3 },
      },
    },
    rightChoice: {
      label: '劝老儒先携医药卜筮农书避入深山，保全性命以待天时',
      stance: '韬光全生',
      effects: { livelihood: 9, order: 6, spirit: -7, martial: -4 },
      outcomeText:
        '秦律不焚医药卜筮种树之书。老儒携弟子隐入山林口耳背诵，待暴秦灰飞烟灭之日再传薪火。',
    },
  },
  {
    id: 'qc_3',
    eraId: 'qin_chu',
    yearLabel: '秦二世元年 · 前209年七月',
    location: '蕲县大泽乡 · 破庙篝火',
    witnessRole: '避雨同行客',
    title: '大泽夜雨，揭竿惊雷',
    shijiSource: '《史记·陈涉世家》',
    shijiQuote: '会天大雨，道不通，度已失期。失期，法皆斩。陈胜、吴广乃谋……召令徒属曰：“公等遇雨，皆已失期，失期当斩。藉第令毋斩，而戍死者固十六七。且壮士不死即已，死即举大名耳，王侯将相宁有种乎！”',
    narrative:
      '瓢泼大雨冲毁了通往渔阳的土路。九百名贫苦戍卒被困大泽乡：按秦律，误期者斩；不误期，戍边十死六七！火光映照下，曾与人佣耕叹息“燕雀安知鸿鹄之志”的陈涉登高振臂，九百人斩木为兵、揭竿为旗！',
    leftChoice: {
      label: '拾起篝火旁朱书丹帛，实录“王侯将相宁有种乎”的千古呐喊',
      stance: '记民抗争',
      effects: { spirit: 10, martial: 9, order: -10, livelihood: -4 },
      outcomeText:
        '这句呐喊如惊雷劈开两千年门第铁幕！纵陈涉仅六月而败，由他点燃的天下反秦烈火已成燎原之势。',
      grantRelicId: 'relic_daze_silk',
    },
    rightChoice: {
      label: '随乡民开官仓赈济饥馁，劝义军严明军纪勿扰百姓',
      stance: '护民恤乱',
      effects: { livelihood: 10, order: 6, martial: -6, spirit: -5 },
      outcomeText:
        '官仓敞开，饥民得以活命。你在旅途札记中写道：得民心者兴，失民心者纵有函谷百二山河亦如累卵。',
    },
  },
  {
    id: 'qc_4',
    eraId: 'qin_chu',
    yearLabel: '秦二世三年 · 前207年冬',
    location: '漳水渡口 · 巨鹿城北',
    witnessRole: '壁上观战客',
    title: '破釜沉舟，巨鹿救赵',
    shijiSource: '《史记·项羽本纪》',
    shijiQuote: '项羽乃悉引兵渡河，皆沉船，破釜甑，烧庐舍，持三日粮，以示士卒必死，无一还心。于是至则围王离，与秦军遇，九战，绝其甬道，大破之。',
    narrative:
      '章邯、王离四十万秦军主力猛攻巨鹿，十余路诸侯援军筑高垒畏缩不前。寒冬漳水边，二十四岁的项羽率楚军悉数渡河，砸碎铁锅、凿沉渡船，只带三日干粮直扑秦军大营！杀声震天，诸侯壁上观者无不战栗。',
    leftChoice: {
      label: '立于高坡记下楚军九战九捷、诸侯膝行辕门的旷世豪情',
      stance: '壮哉兵威',
      effects: { martial: 12, spirit: 7, order: -7, livelihood: -7 },
      outcomeText:
        '楚战士无不一以当十，呼声动天！秦军主力灰飞烟灭，西楚霸王的威名自此震烁古今。',
    },
    rightChoice: {
      label: '救助巨鹿围城中劫后余生的百姓，潜心疗愈战后疮痍',
      stance: '忧思战后',
      effects: { livelihood: 10, order: 6, martial: -8, spirit: -5 },
      outcomeText:
        '你在断垣残壁间救助孤儿，听闻新安城南秦降卒遭坑的传闻，暗叹勇冠三军者未必能安抚四海人心。',
    },
  },

  // ==================== 卷七：汉家与太史公 ====================
  {
    id: 'hs_1',
    eraId: 'han_shiji',
    yearLabel: '汉元年十二月 · 前206年',
    location: '新丰鸿门 · 霸王军帐外',
    witnessRole: '帐外执壶随役',
    title: '鸿门玉玦，剑影藏锋',
    shijiSource: '《史记·项羽本纪》',
    shijiQuote: '范增数目项王，举所佩玉玦以示之者三，项王默然不应……项庄拔剑起舞，项伯亦拔剑起舞，常以身翼蔽沛公，庄不得击。',
    narrative:
      '你借送酒之机立于鸿门大帐帘外：席间范增三次举起玉玦示意决断，项羽却顾念妇人之仁默然不应；项庄剑锋森寒，樊哙撞倒守卫闯帐嗔目啖生彘肩，刘邦借如厕之名正欲从骊山小道脱身。',
    leftChoice: {
      label: '暗为张良樊哙指点芷阳小径，助关中免于再起巷战',
      stance: '察势知微',
      effects: { order: 9, livelihood: 7, martial: -8, spirit: -5 },
      outcomeText:
        '沛公轻骑脱险而去，范增拔剑撞碎玉斗长叹：“竖子不足与谋！”天下大势在杯酒剑舞间悄然易手。',
    },
    rightChoice: {
      label: '细录帐中每个人神情辞色，成就千古第一叙事现场',
      stance: '妙笔传神',
      effects: { spirit: 10, martial: 6, order: -6, livelihood: -5 },
      outcomeText:
        '项王的踌躇、范增的焦灼、樊哙的豪勇与刘邦的机变，一颦一笑皆凝于你笔端，宛若活生生重现眼前。',
    },
  },
  {
    id: 'hs_2',
    eraId: 'han_shiji',
    yearLabel: '汉五年十二月 · 前202年',
    location: '垓下夜营 · 乌江渡口',
    witnessRole: '渡口候船旅人',
    title: '四面楚歌，乌江不渡',
    shijiSource: '《史记·项羽本纪》',
    shijiQuote: '乌江亭长檥船待，谓项王曰：“江东虽小，地方千里，众数十万人，亦足王也。愿大王急渡。”项王笑曰：“天之亡我，我何渡为！且籍与江东子弟八千人渡江而西，今无一人还，纵江东父兄怜而王我，我何面目见之？”',
    narrative:
      '垓下四面楚歌散尽，你立在晨雾弥漫的乌江岸边。浑身血迹的项羽仅剩二十八骑突围至此，老亭长撑着全江唯一一条木船苦劝急渡；霸王却抚摸乌骓马仰天悲笑，将宝马赠予亭长，返身步战群敌！',
    leftChoice: {
      label: '替亭长牵住悲鸣的乌骓马，拾起折戟，为败军英雄立本纪级纪传',
      stance: '不以成败论英雄',
      effects: { spirit: 10, martial: 6, order: -7, livelihood: -4 },
      outcomeText:
        '不以成败论英雄！你将乌江残戟收入行囊——日后司马迁读你此卷，遂破例将未尝称帝的项羽列入《本纪》。',
      grantRelicId: 'relic_wujiang_halberd',
      echoBonus: {
        relicId: 'relic_yishui_zhu',
        extraText: '《易水变徵筑谱》与垓下《拔山歌》在你心中共鸣，悲剧英雄的千古浩气令史笔直抵人心！',
        extraEffects: { spirit: 3, order: 4 },
      },
    },
    rightChoice: {
      label: '望江水东流叹战乱终歇，转身协助江淮流民返乡复耕',
      stance: '息兵归农',
      effects: { livelihood: 10, order: 7, martial: -9, spirit: -5 },
      outcomeText:
        '八年秦末楚汉战火终于熄灭。乌江水洗尽血色，两岸荒芜已久的田畴重新升起了袅袅炊烟。',
    },
  },
  {
    id: 'hs_3',
    eraId: 'han_shiji',
    yearLabel: '汉高祖至文景 · 前202年—前157年',
    location: '长安城门 · 渭北农庄',
    witnessRole: '长安归旅人',
    title: '约法三章，与民休息',
    shijiSource: '《史记·高祖本纪》',
    shijiQuote: '召诸县父老豪桀曰：“父老苦秦苛法久矣……与父老约，法三章耳：杀人者死，伤人及盗抵罪。余悉除去秦法。”……乃使人与秦吏行县乡邑，告谕之。秦民大喜，争持牛羊酒食献飨军士。',
    narrative:
      '长安初立，萧何收秦图籍知天下厄塞户口，曹参继之行黄老清静无为之政，直至文景之世减免田租、废除肉刑。你在渭北集市看见老农赶着牛车欢笑，太仓之粟陈陈相因，贯钱之绳朽断难数。',
    leftChoice: {
      label: '与渭北老农共庆丰年，记录“清静无为、轻徭薄赋”之休养盛景',
      stance: '礼赞休养',
      effects: { livelihood: 9, order: 7, martial: -7, spirit: -4 },
      outcomeText:
        '农工商贾各安其业，你在竹简上记下市井百态——历史不止有王侯将相，亦有千千万万普通人的生计荣枯。',
      echoBonus: {
        relicId: 'relic_daze_silk',
        extraText: '摩挲着《大泽篝火丹帛》，你深感汉廷之所以敢轻徭薄赋，正因亲历过秦亡大泽惊雷的教训！',
        extraEffects: { order: 3, spirit: 4 },
      },
    },
    rightChoice: {
      label: '北望边塞匈奴烽火，在盛世富庶中秉笔疾书整军备武之策',
      stance: '居安思危',
      effects: { martial: 9, order: 5, livelihood: -6, spirit: 6 },
      outcomeText:
        '马邑与漠北的风沙正在酝酿新的远征。几代人积蓄的国力，即将化作汉武盛世开疆拓土的雷霆。',
    },
  },
  {
    id: 'hs_4',
    eraId: 'han_shiji',
    yearLabel: '汉武征和年间 · 前91年',
    location: '长安兰台 · 太史令书房',
    witnessRole: '走过三千年的行者',
    title: '兰台孤灯，太史公书成',
    shijiSource: '《史记·太史公自序》',
    shijiQuote: '罔罗天下放失旧闻，王迹所兴，原始察终，见盛观衰，论考之行事，略推三代，录秦汉，上记轩辕，下至于兹……凡百三十篇，五十二万六千五百字，为《太史公书》。',
    narrative:
      '三千年风霜在门外凝止。兰台石室中一盏豆油孤灯摇曳，饱受宫刑屈辱却目光如炬的司马迁正伏案疾书。听见脚步声，太史公抬头望向风尘仆仆的你，轻声问道：“远客自轩辕五帝而来，这一路苍生兴替，当作何结语？”',
    leftChoice: {
      label: '解下行囊全部竹简信物呈上：“愿为苍生与不屈者留名，藏之名山，传之后人！”',
      stance: '成一家之言',
      effects: { spirit: 8, livelihood: 5, order: 4, martial: -3 },
      outcomeText:
        '司马迁双手接过带着涿鹿烟尘、黄河泥沙与乌江夜露的竹简，热泪落于素帛之上，提笔写下最后的《太史公自序》！',
      echoBonus: {
        relicId: 'relic_hidden_classics',
        extraText: '当《壁中暗藏残简》在灯下展开，先秦散佚世系尽数补齐，百三十篇《史记》浑然天成、光照千秋！',
        extraEffects: { spirit: 4, order: 4 },
      },
    },
    rightChoice: {
      label: '与太史公秉烛夜谈治乱之道：“原始察终，见盛观衰，愿为万世执政者作明镜！”',
      stance: '通古今之变',
      effects: { order: 8, spirit: 6, martial: 4, livelihood: 3 },
      outcomeText:
        '灯花轻爆，窗外长安星河浩瀚。十二本纪、十表、八书、三十世家、七十列传终成绝唱，而你的行旅亦化作青史回响！',
      echoBonus: {
        relicId: 'relic_gonghe_slip',
        extraText: '你呈出《共和元年木牍》，令《十二诸侯年表》与《三代世表》纪年严丝合缝，太史公抚掌长叹！',
        extraEffects: { order: 4, spirit: 4 },
      },
    },
  },
];

export const ENDINGS: Ending[] = [
  // ==================== 8 种中途失衡结局 ====================
  {
    id: 'end_livelihood_low',
    type: 'imbalance',
    dimension: 'livelihood',
    direction: 'low',
    title: '流民载道 · 驿路荒芜',
    subtitle: '【苍生耗竭】黎庶失所，行旅中断于饥馑荒原',
    taishigongComment:
      '太史公曰：民惟邦本，本固邦宁。昔夏桀、秦季赋敛无度，致天下嗷嗷，十室九空。行者虽怀素简，奈何千里无鸡鸣，炊烟断绝，史笔亦困于荒途，悲夫！',
    epilogue:
      '干裂的驿道上再无一户人家能讨得半瓢饮水。你将已写满的竹简埋入老槐树下，盼后来风调雨顺之世有人重掘此卷。',
  },
  {
    id: 'end_livelihood_high',
    type: 'imbalance',
    dimension: 'livelihood',
    direction: 'high',
    title: '奢靡忘危 · 兼并暗涌',
    subtitle: '【苍生失度】富庶无节，豪强兼并而纲纪消融',
    taishigongComment:
      '太史公曰：物盛则衰，时极而转。仓廪虽盈而无礼法节制，则豪杰并起、富者田连阡陌，骄逸之气浸淫朝野。行者沉醉市井繁华，竟不知大厦已在笙歌中倾斜。',
    epilogue:
      '长安与临淄式的酒肆歌楼留住了你的脚步。你在锦衣玉食的喧嚣中合上空白竹简，成了富贵尘世里的一名寻常寓公。',
  },
  {
    id: 'end_order_low',
    type: 'imbalance',
    dimension: 'order',
    direction: 'low',
    title: '礼崩乐坏 · 群雄无忌',
    subtitle: '【礼法归零】盟约尽毁，乱世劫火吞没行囊',
    taishigongComment:
      '太史公曰：礼以节人，乐以发和；礼乐崩弛，则臣弑其君、子弑其父者接踵而起。大道既隐而法纪荡然，虽有仁人志士奔走呼号，亦难挽狂澜于既倒。',
    epilogue:
      '失序的溃兵与流寇在渡口劫掠行旅，散落的竹简顺着浑浊河水漂向远方。没有最低限度的秩序，连记录本身亦无处安放。',
  },
  {
    id: 'end_order_high',
    type: 'imbalance',
    dimension: 'order',
    direction: 'high',
    title: '苛法如虎 · 道路以目',
    subtitle: '【礼法满溢】密网严刑，天下噤声再无真言',
    taishigongComment:
      '太史公曰：法令者治之具，而非制治清浊之源也。法网密于秋荼，刑罚惨于猛虎，则上下相遁，道路以目。史官不敢秉笔，行客不敢采风，秦之所以速亡者在此矣。',
    epilogue:
      '关卡官吏逐字盘查往来书简，街巷百姓见你问话便匆匆掩门。在万马齐喑的铁律之下，你的采风之旅被迫戛然而止。',
  },
  {
    id: 'end_martial_low',
    type: 'imbalance',
    dimension: 'martial',
    direction: 'low',
    title: '武备废弛 · 山河倾覆',
    subtitle: '【兵戈归零】甲胄生锈，城郭沦陷于铁骑烽烟',
    taishigongComment:
      '太史公曰：天下虽安，忘战必危。昔宋襄空言仁义而败于泓水，周室弛于戎备而失宗周。无干城之固，则钟鼓礼器终沦为强邻战利耳。',
    epilogue:
      '边关烽燧无人守望，胡骑与强邻战车长驱直入。你在燃起大火的学宫外抢出半卷残书，目睹繁华城郭化作焦土。',
  },
  {
    id: 'end_martial_high',
    type: 'imbalance',
    dimension: 'martial',
    direction: 'high',
    title: '白骨露野 · 天地战鼓',
    subtitle: '【兵戈满溢】穷兵黩武，杀伐狂潮席卷九州',
    taishigongComment:
      '太史公曰：兵者凶器，圣人不得已而用之。若恃强好战，坑降屠城，使丁壮死于锋镝、老弱转于沟壑，纵能拔城百座，亦不过焦土之上孤王耳！',
    epilogue:
      '连绵不绝的征兵令锁死了所有关隘，天地间只剩战车轰鸣与乌鸦悲啼。你不忍再看丹水与巨鹿般的血色，折笔隐入深山。',
  },
  {
    id: 'end_spirit_low',
    type: 'imbalance',
    dimension: 'spirit',
    direction: 'low',
    title: '迷失尘烟 · 忘却来路',
    subtitle: '【史心归零】随波逐流，化作岁月中的无名过客',
    taishigongComment:
      '太史公曰：人固有一死，或重于泰山，或轻于鸿毛。观史而不辨真伪，行世而苟合流俗，则三千年云烟过眼，终与草木同朽，未留一字于人间。',
    epilogue:
      '你在漫长的岁月旅途中渐渐麻木，不再追问碑铭背后的真相。某日清晨醒来，行囊中的竹简字迹已如晨雾般消散无踪。',
  },
  {
    id: 'end_spirit_high',
    type: 'imbalance',
    dimension: 'spirit',
    direction: 'high',
    title: '直笔犯忌 · 素简焚火',
    subtitle: '【史心满溢】锋芒毕露，触怒权柄而身陷缧紲',
    taishigongComment:
      '太史公曰：昔崔杼弑君而齐太史兄弟三人死节，董狐直笔而孔子称良史。然龙有逆鳞，直道难容于暗世；不知藏器待时，则身毁而书亦不存，良可痛惜！',
    epilogue:
      '你在闹市朗声诵读权贵隐讳的实录，终招致卫尉围捕。火光吞没行囊的那一刻，你明白司马迁“隐忍苟活，幽于粪土之中而不辞”究竟需要何等孤勇。',
  },

  // ==================== 4 种通关青史终局 ====================
  {
    id: 'end_grand_historian',
    type: 'complete',
    title: '究天人之际 · 良史绝唱',
    subtitle: '【天人合一终局】四维均衡，信物丰赡，成就无韵之《离骚》',
    taishigongComment:
      '太史公曰：自黄帝始，历三代、春秋、战国、秦楚至于麟止，上下三千余岁！行者不虚美，不隐恶，兼怀苍生之悯、礼法之度、止戈之智与金石之诚。此真所谓“究天人之际，通古今之变，成一家之言”者也！',
    epilogue:
      '兰台灯火彻夜长明。你带回的远古合符、共和木牍与民间残简补全了百三十篇《太史公书》最后一块拼图。当晨曦照亮长安城阙，你转身步入历史长风，知道这部史书将陪伴华夏子孙直至万世。',
  },
  {
    id: 'end_peoples_epic',
    type: 'complete',
    title: '苍生列传 · 民间长歌',
    subtitle: '【仁心归民终局】俯身泥土，为无名黔首立不朽传记',
    taishigongComment:
      '太史公曰：王侯将相之兴替，皆托命于阡陌耕织之民。行者三千年步履，不慕庙堂衮冕，独记河工之汗、陈蔡之粟、大泽之呼与渭北之犁。青史有此温度，则百姓悲欢永不湮没！',
    epilogue:
      '司马迁翻阅你记录的陶工、役夫、戍卒与农人小传，在《货殖列传》与《陈涉世家》中郑重添入数笔。帝王陵阙终会风化，而人间烟火生生不息。',
  },
  {
    id: 'end_rites_mirror',
    type: 'complete',
    title: '礼法千秋 · 治世明镜',
    subtitle: '【制度考源终局】原始察终，梳理三千年礼乐法度得失',
    taishigongComment:
      '太史公曰：前事不忘，后事之师也。自尧历周礼至于商君秦制、汉家约法，礼与法相辅则治，偏执一端则乱。行者条分缕析，考制度之沿革，足为后世王者与士大夫治国之龟鉴！',
    epilogue:
      '你的札记被编入《八书》与《十表》脉络之中，礼乐、律历、河渠、平准源流井然。无数后世治国者将在灯下展读此卷，见盛观衰。',
  },
  {
    id: 'end_iron_chronicle',
    type: 'complete',
    title: '金戈浩气 · 英雄本色',
    subtitle: '【风骨纪传终局】慷慨悲歌，铭刻乱世豪杰与侠烈风骨',
    taishigongComment:
      '太史公曰：自涿鹿干戈至于牧野、长平、巨鹿、乌江，天下英雄豪杰并起，或成王业，或败走麦城，然其慷慨赴义、明知不可为而为之之气概，岂可以成败论哉！得行者此卷，英魂凛凛如生！',
    epilogue:
      '易水的筑声与乌江的涛声在兰台石室中久久回荡。《刺客列传》《游侠列传》与《项羽本纪》因你的现场见证而血脉偾张，引无数后人抚卷长叹。',
  },
];
