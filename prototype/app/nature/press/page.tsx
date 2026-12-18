import {redirect} from 'next/navigation';
import {localeHref,type Locale} from '../../i18n';
export default function Press({locale='en'}:{locale?:Locale}={}){
  return redirect(localeHref(locale,'/nature#related-press'));
}
