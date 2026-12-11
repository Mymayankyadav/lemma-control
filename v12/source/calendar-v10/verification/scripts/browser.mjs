import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
export async function browser(){return chromium.launch({headless:true,...(process.env.LEMMA_CHROMIUM_EXECUTABLE?{executablePath:process.env.LEMMA_CHROMIUM_EXECUTABLE}: {})});}
export const root=path.resolve(import.meta.dirname,'../..');
export const previewUrl=pathToFileURL(path.join(root,'screen-preview.html')).href;
export const deckUrl=pathToFileURL(path.join(root,'lemma-calendar-design-review-v10.html')).href;
export const sizes={web:{width:1280,height:800},ipad:{width:1180,height:820},phone:{width:390,height:844},small:{width:320,height:740},wide:{width:1600,height:1000},portrait:{width:768,height:1024},compact:{width:1024,height:768},landscape:{width:844,height:390},largephone:{width:430,height:932}};
export const deviceMetadata={small:'phone',wide:'web',portrait:'ipad',compact:'web',landscape:'phone',largephone:'phone'};
