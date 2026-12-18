import Nature from '../page';
import {pageMetadata} from '../../locale-metadata';
import type {Locale} from '../../i18n';
export const metadata=pageMetadata('/nature/field-notes');
export default function Page({locale='en'}:{locale?:Locale}={}){return <Nature locale={locale} section='field-notes'/>}
