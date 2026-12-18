import NaturePress from '../../nature/press/page';
import NatureCommissions from '../../nature/commissions/page';
import NatureObjects from '../../nature/objects/page';
import NatureFilms from '../../nature/field-notes/page';
import NatureProduct from '../../nature/xiaoyangfang/page';
import { notFound } from 'next/navigation';
import Manovich from '../../interviewing-ai-manovich/page';
import Home from '../../page';
import Nature from '../../nature/page';
import Knowledge from '../../knowledge-in-place/page';
import Platforms from '../../platforms-fandom-public-knowledge/page';
import Aesop from '../../aesop-cultural-collaborations/page';
import Publications from '../../publications/page';
import Photography from '../../photography/page';
import About from '../../about/page';
import { pageMetadata } from '../../locale-metadata';

import Shaonian from '../../shaonian/page';
const pages = { shaonian:Shaonian, 'nature/press': NaturePress, 'nature/commissions': NatureCommissions, 'nature/objects': NatureObjects, 'nature/field-notes': NatureFilms, 'nature/xiaoyangfang': NatureProduct, 'interviewing-ai-manovich': Manovich, '': Home, nature: Nature, 'knowledge-in-place': Knowledge, 'platforms-fandom-public-knowledge': Platforms, 'aesop-cultural-collaborations': Aesop, publications: Publications, photography: Photography, about: About };
type Props = { params: Promise<{ slug?: string[] }> };

async function route({ params }: Props) {
  const { slug = [] } = await params;
  const key = slug.join('/');
  if (!Object.hasOwn(pages, key)) notFound();
  return key as keyof typeof pages;
}

export async function generateMetadata(props: Props) {
  return pageMetadata('/' + await route(props), 'zh');
}

export default async function ChinesePage(props: Props) {
  const Page = pages[await route(props)];
  return <Page locale="zh" />;
}
