import type { Metadata } from 'next';
import type { Locale } from './i18n';

const pages: Record<string, [string, string, string, string]> = {
  '/': ['Chen Lu', 'Chen Lu', 'Field research, public knowledge, and human–AI systems.', '田野研究、公共知识，以及人与 AI 的协作。'],
  '/interviewing-ai-manovich': ['Interviewing AI Manovich','采访 AI 马诺维奇','An interview experiment with Lev Manovich and ChatGPT, revisited two years later.','与列夫·马诺维奇和 ChatGPT 的采访实验，以及两年后的回望。'],
  '/nature': ['Nature, Knowledge & AI', '自然、知识与 AI', 'Field observation, editorial practice, physical making and a collaborative nature-observation product.', '蝴蝶观察、内容创作、实体制作，以及协作开发的自然观察产品。'],
  '/knowledge-in-place': ['Knowledge in Place', '在地知识', 'Field reporting, historical routes and collaborative publishing.', '沿历史路线做田野报道，与作者和编辑合作出版。'],
  '/platforms-fandom-public-knowledge': ['Platforms, Fandom & Public Knowledge', '平台、粉丝文化与公共知识', 'A research-led public media project by Chen Lu.', '从解释报道、专家访谈与公众提问，到平台与注意力研究。'],
  '/shaonian':['Shaonian — Editorial Design','《少年》杂志与编辑设计','Editing comics, animation and character design for young readers.','为少年读者编辑动漫与角色设计专题。'],
  '/aesop-cultural-collaborations': ['Aesop — Selected Commissions', 'Aesop 品牌合作', 'Commissioned Aesop brand projects shaped through editorial strategy, local cultural research, interviewing and writing.', '受 Aesop 委托，以编辑策划、本地文化研究、采访和写作完成品牌内容。'],
  '/publications': ['Selected Writing', '精选文章', 'Selected writing on AI, platforms, place, art and technology.', '关于 AI、平台、地方、艺术与技术的精选文章。'],
  '/photography': ['Photography', '摄影', 'Photography across public space, place, portraiture, editorial still life and commissioned food and events.', '公共空间、旅行、人像、静物，以及餐饮与活动委托摄影。'],
  '/about': ['About', '关于', 'From digital media and museum studies to reporting, visual practice, and returning to technology through AI and product work.', '从数字媒体和博物馆学起步，做报道与视觉创作，如今借助 AI 尝试开发产品。'],
};

export function pageMetadata(path: string, locale: Locale = 'en'): Metadata {
  const [en, zh, enDescription, zhDescription] = pages[path] ?? (path.startsWith('/nature/') ? pages['/nature'] : pages['/']);
  const chapters:Record<string,[string,string]>={'xiaoyangfang':['Xiaoyangfang','小样方'],'field-notes':['Writing & Film','写作与影像'],'objects':['Objects','实物设计'],'commissions':['Commissions','委托合作'],'press':['Press','媒体报道']};
  const chapter=path.startsWith('/nature/')?chapters[path.split('/')[2]]:undefined;
  const title = `${chapter ? chapter[locale==='zh'?1:0]+' · ' : ''}${locale === 'zh' ? zh : en}${path === '/' ? '' : ' · Chen Lu'}`;
  const description = locale === 'zh' ? zhDescription : enDescription;
  return { title, description, openGraph: { title, description, locale: locale === 'zh' ? 'zh_CN' : 'en_US' } };
}
