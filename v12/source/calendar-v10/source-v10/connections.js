(function registerCalendarConnections(L) {
  "use strict";
/* Original calendar still lifes. Drawings use the same pigment families as the app's paper illustrations. */
const ExperienceArt = (() => {
  const pigment = {
    paper: '#fff9ed', warm: '#f0dfc5', shadow: '#d9c8b8',
    ink: '#423638', berry: '#a8476d', wine: '#733349', blush: '#eecbd0',
    ochre: '#d29b48', gold: '#f3d58f', moss: '#63816c', sage: '#bdd0b7',
    blue: '#687c9a', sky: '#ced8df', violet: '#8a799d', lavender: '#d5ccde'
  };
  const P = pigment;
  const path = (d, fill = 'none', stroke = P.ink, width = 1.7, extra='') =>
    '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '" ' + extra + '/>';
  const circle = (x, y, radius, fill, stroke='none', width=1) =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + radius + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '"/>';
  const rect = (x,y,w,h,rx,fill,stroke=P.ink,width=1.7) =>
    '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
  const group = (at, inner) => '<g transform="' + at + '">' + inner + '</g>';
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  function sprig(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 0Q-4 -31 6 -63M0 -13Q-7 -22 -17 -24M1 -32Q10 -39 19 -42M3 -45Q-2 -51 -9 -55','none',P.moss,2)+
      path('M-1 -12Q-22 -13 -24 -26Q-10 -28 -1 -12Z',P.sage,P.moss,1.2)+
      path('M0 -29Q6 -47 24 -46Q24 -34 0 -29Z',P.sage,P.moss,1.2)+
      path('M3 -42Q-16 -44 -16 -59Q-1 -58 3 -42Z',P.sage,P.moss,1.2)+
      path('M5 -56Q1 -70 12 -78Q18 -66 5 -56Z',P.sage,P.moss,1.2)+
      path('M-4 -16l-13 -8M6 -34l12 -8M0 -46l-12 -10M6 -59l5 -12','none',P.moss,.9));
  }
  function pen(x,y,angle=-14,scale=1) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 0L64 0 77 3.6 64 7.2H0Z',P.ochre)+path('M0 1.3h7v4.7H0Z',P.blush)+
      path('M63 0v7.2L77 3.6Z',P.warm)+path('M71 2.1l6 1.5-6 1.6Z',P.ink,'none',0)+path('M8 2.5h53','none',P.paper,1));
  }
  function lens(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M19 18l8 7-5 6-8-9Z',P.ochre)+path('M25 23q2-2 4 0l23 20q2 2-1 5l-3 3q-2 1-4-1L22 29q-1-2 1-4z',P.berry)+
      circle(0,0,27,P.ochre)+circle(0,0,26,'none',P.ink,2)+circle(0,0,21,P.sky,P.ink,1.4)+
      path('M-13 -6Q-12 -15 -4 -16M-15 0l1 -3M-5 17Q5 20 12 13','none',P.paper,2.1)+
      path('M25 29l19 16','none',P.blush,1.3));
  }
  function book(x,y,scale=1,angle=0,tone=P.berry) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 10L91 0 105 10 104 31 15 41 0 32Z',tone)+
      path('M12 18l90 -10v20L13 38Q8 29 12 18Z',P.paper)+
      path('M15 23l84 -10M15 28l84 -10M16 33l84 -10','none',P.shadow,1.1)+
      path('M0 8L90 -2 104 7 14 18Z',tone)+path('M4 10l8 5M14 11l73 -8','none',P.paper,.8)+
      path('M56 28l12 -1 1 15-7-4-5 5Z',P.ochre,P.ink,1.1));
  }
  function letter(x,y,scale=1,angle=0,fill=P.paper) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      rect(0,0,94,61,3,fill)+path('M0 5l46 31 48-31M2 58l36-28m17 1 36 26','none',P.ink,1.5)+
      path('M45 31l5 1 3 4-1 4-4 2-6-1-2-5Z',P.berry,P.wine,1.2)+path('M46 34l2 3 2-2','none',P.blush,1.1)+
      path('M8 8h15M8 12h8','none',P.shadow,1));
  }
  function spiral(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      rect(3,3,101,81,4,P.blush)+rect(0,0,99,79,3,P.paper)+
      path('M1 17h97V1H1Z',P.berry)+repeat(5,i=>path('M'+(12+i*18)+' 8q-4-9 1-12q4-1 4 6','none',P.ink,2))+
      repeat(4,i=>path('M9 '+(26+i*13)+'h81','none',P.shadow,.8))+repeat(6,i=>path('M'+(12+i*15)+' 22v49','none',P.shadow,.8))+
      path('M26 37h13v9H26Z',P.gold,'none',0)+path('M57 50h13v9H57Z',P.sage,'none',0)+circle(78,31,5,P.berry)+path('M76 31l2 2 3-4','none',P.paper,1.1));
  }
  function dial(x,y,scale=1,filled=P.paper) {
    return group('translate('+x+' '+y+') scale('+scale+')',
      path('M-8 -29h16v5H-8Z',P.ochre)+path('M-3 -32h6v3h-6Z',P.ink)+
      circle(0,0,27,P.ochre,P.ink,1.8)+circle(0,0,22,filled,P.ink,1)+
      repeat(12,i=>group('rotate('+(i*30)+')',path('M0 -20v3','none',P.ink,1.1)))+
      path('M-9 -6L0 0 9 -13','none',P.wine,2)+circle(0,0,2.3,P.berry));
  }
  function tickets(x,y,scale=1,angle=0) {
    const card=(dy,color,offset)=>group('translate('+offset+' '+dy+')',
      path('M0 0h83v11q-6 3 0 7v14H0V20q6-4 0-8Z',color)+path('M17 2v28','none',P.ink,1.1,'stroke-dasharray="2 3"')+
      circle(8,7,2.1,P.paper)+path('M24 10h38m-38 6h28m-28 6h17','none',P.ink,1.1)+repeat(5,i=>path('M'+(69+i*2)+' 8v16','none',P.ink,i%2?1.4:.7)));
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',card(0,P.sky,5)+card(10,P.gold,0));
  }
  function stack(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 5l54 -7 19 14v62l-73 8Z',P.warm)+path('M6 0l46 -5 17 13v61l-63 8Z',P.paper)+
      path('M52 -5L52 11 69 8Z',P.blush)+path('M14 17l29-3m-29 11 41-4m-41 13 48-5m-47 13 46-5m-46 13 32-3','none',P.shadow,1.5)+
      path('M11 60l9 5 16 -16','none',P.moss,2.2));
  }
  function key(x,y,angle=0,scale=1) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M5 7l40-1V1h7v6h7v8H8Z',P.ochre)+circle(0,10,11,P.gold,P.ink,1.7)+circle(0,10,4,P.paper,P.ink,1.2)+path('M12 10h29','none',P.paper,1.1));
  }
  function ledger(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 9Q29 -3 54 6Q77 -5 105 1l1 67q-28 -3-52 9Q27 68 1 78Z',P.moss)+
      path('M2 5Q28 -5 53 3Q80 -8 101 -2l1 66Q77 61 53 73Q27 63 3 73Z',P.paper)+
      path('M53 4v68','none',P.shadow,1.4)+repeat(6,i=>path('M9 '+(13+i*8)+'Q28 '+(7+i*8)+' 46 '+(13+i*8)+'M61 '+(12+i*8)+'Q81 '+(5+i*8)+' 94 '+(7+i*8),'none',P.shadow,.85))+
      path('M71 2l6-1v21l-4-3-3 5Z',P.berry,P.wine,1));
  }
  function stamp(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M-23 15l47-2 4 10-51 3Z',P.berry)+path('M-20 12l40-2 4 7-47 3Z',P.warm)+
      path('M-13 9q8-4 6-13l-3-13q0-9 10-10 9-1 11 8 0 5-3 14-2 9 6 12Z',P.ochre)+path('M-4 -21q5-4 9 0','none',P.paper,1.5));
  }
  function envelopeScene(){
    return sprig(227,138,.84,22)+letter(43,75,.96,-15,P.gold)+letter(81,76,1.37,7,P.paper)+tickets(27,133,.53,-5)+pen(172,155,-20,.78);
  }
  function availabilityScene(){
    return spiral(54,47,1.21,-6)+dial(186,108,1.35,P.paper)+sprig(217,151,.58,18)+pen(38,158,-7,.92);
  }
  function privacyScene(){
    return ledger(42,89,1.22,-8)+lens(169,81,1.08,-17)+key(180,138,-17,.82)+sprig(226,146,.58,16);
  }
  function integrationScene(){
    return stack(43,77,1.02,-9)+spiral(127,67,.98,7)+path('M94 117Q126 94 151 116m-8-10 9 10-13 3','none',P.berry,3)+sprig(231,147,.57,23)+pen(109,158,-3,.81);
  }
  function importScene(){
    return stack(50,65,1.15,-8)+stack(85,59,1.1,4)+stamp(180,113,1.04,-8)+tickets(167,133,.76,4)+sprig(235,153,.54,23);
  }
  function searchScene(){
    return book(44,122,.96,-5,P.moss)+stack(68,62,.85,5)+lens(162,83,1.3,-4)+sprig(218,147,.67,18)+pen(66,158,-5,.73);
  }
  function preferenceScene(){
    return spiral(62,54,1.22,-6)+pen(115,135,-30,1.18)+dial(196,111,.78,P.gold)+sprig(233,148,.56,12);
  }
  function recoverScene(){
    return ledger(49,82,1.31,-7)+stack(150,72,.79,8)+stamp(180,138,.72,-12)+sprig(228,147,.68,20);
  }
  function timeZoneScene(){
    return spiral(60,70,.91,-8)+dial(129,87,1.4,P.paper)+dial(194,110,.98,P.sky)+sprig(232,151,.65,18)+pen(48,152,-10,.73);
  }
  function invitationScene(){
    return letter(39,92,1.11,-11,P.blush)+stack(124,52,.96,10)+dial(185,118,.94,P.paper)+sprig(227,148,.69,18);
  }
  function studyScene(){
    return book(46,121,1.05,-4,P.moss)+ledger(63,68,1.15,-4)+pen(151,139,-34,1.06)+sprig(229,143,.76,17);
  }
  function hourglass(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M-20 -32h42q-1 18-16 29 15 13 16 35h-43q2-22 17-35-16-11-16-29Z',P.sky,P.blue,1.4)+
      path('M-13 -17h28L4 -5H0Z',P.gold,P.ochre,1.1)+path('M-14 26q5-10 16-17 11 6 16 17Z',P.gold,P.ochre,1)+
      path('M2 -5V8','none',P.ochre,1.1)+path('M-24 -36h51v6h-51zM-25 31h52v6h-52z',P.berry)+
      path('M-24 -29v58m50-58v58','none',P.ochre,1.7)+path('M-16 -26q2 9 7 14M17 24q-1-5-6-12','none',P.paper,1.4));
  }
  function globe(x,y,scale=1) {
    return group('translate('+x+' '+y+') scale('+scale+')',
      path('M-26 -36A45 45 0 0 1 25 36m-25-1 5 19m-22 2 38-2','none',P.ochre,4)+
      circle(0,0,35,P.sky,P.ink,1.5)+
      path('M-29 -17l6-8 12-6 12 3 1 8-8 7 1 8-7 2-6-4-3 -9zM-10 5l11-3 8 5-3 8-5 4-2 12-5-3-3-13zM11 -19l9 1 9 7-5 5-7-1-4 6-8-5-1-8zM19 15l10-2 2 5-6 4-7-2z',P.sage,P.moss,.9)+
      path('M-33 -8Q-3 -2 34 -8M-32 12Q-1 17 32 10M-16 -30Q-36 -2 -11 32M9 -33Q-8 -4 16 31M21 -26Q8 -3 26 20','none',P.blue,.8)+
      path('M-32 -30l6 6m50 48 7 7','none',P.ink,1.8)+circle(-26,-25,2.1,P.ochre)+circle(25,23,2.1,P.ochre));
  }
  function feather(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 0Q14-17 18-42Q35-48 48-79Q18-75 9-50Q-1-27 0 0Z',P.sage,P.moss,1.4)+
      path('M-3 7Q7 -29 44 -74M8 -25l2 -18m7 3 16-11M22-48l1-13m4 7 8-4','none',P.moss,1));
  }
  function tray(x,y,scale=1,angle=0){
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 12l71-11 27 9-2 37-80 14L0 48Z',P.moss)+
      path('M1 13l76-10 18 7-76 13Z',P.sage)+path('M5 10l69-10 12 5-69 11Z',P.paper)+
      path('M9 6l50-9 17 4-49 10Z',P.blush)+path('M20 26l74-12-1 28-73 13Z',P.sage)+
      path('M43 32l25-4-1 9-24 4Z',P.gold)+path('M46 35l17-3','none',P.ink,.8)+
      path('M4 26l9 6m-9 0 9 5m-8 0 8 5','none',P.sage,1.1));
  }
  function ruler(x,y,scale=1,angle=0){
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 0h95v17H0Z',P.gold)+repeat(19,i=>path('M'+(3+i*5)+' 0v'+(i%2?4:8),'none',P.ink,.85))+
      path('M5 13h83','none',P.ochre,.7)+circle(90,12,1.4,P.paper,P.ink,.7));
  }
  function foldedMap(x,y,scale=1,angle=0){
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 9L29 0l32 8 25-9 3 61-27 9-31-9-29 10Z',P.paper)+
      path('M29 0l2 60 31 9-1-61Z',P.warm,'none',0)+
      path('M29 0l2 60m30-52 1 61','none',P.shadow,1.3)+
      path('M3 52q15-31 36-17T85 12','none',P.sky,7)+
      path('M10 15l13-3 1 11-14 3zm31 2 12 3 1 10-14-3zm26 27 13-4 1 11-13 4z',P.sage,P.moss,.7)+
      path('M12 45L28 31l15 1 10 9 23-24','none',P.berry,2,'stroke-dasharray="3 3"')+circle(12,45,2.4,P.paper,P.wine,1)+circle(76,17,2.4,P.berry,P.wine,1));
  }
  function ballot(x,y,scale=1,angle=0){
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      rect(0,0,71,86,3,P.paper)+path('M0 0h71v15H0Z',P.blue)+
      repeat(3,i=>{const a=24+i*17;return rect(10,a,9,9,1,i===1?P.sage:P.paper,P.ink,1)+path('M25 '+(a+2)+'h33m-33 4h21','none',P.shadow,1.5);})+
      path('M11 46l4 4 7-9','none',P.moss,2.1)+path('M8 75h54','none',P.shadow,.8));
  }
  function signalBell(x,y,scale=1,angle=0){
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M-25 20Q-18 9-20-3Q-20-25-2-26Q15-28 18-7Q22 9 29 16Z',P.gold,P.ink,1.6)+
      path('M-27 19l59-6 1 6-58 7Z',P.ochre)+path('M-7 -27q-1-7 5-8 6-1 7 6','none',P.ink,2)+
      path('M-3 23q3 11 10 6 3-2 3-9','none',P.ink,2.1)+path('M-12 -5q0-10 8-14m-14 28 3-9','none',P.paper,2)+
      path('M-32-12q-5 8-3 15m60 -25q8 4 11 14','none',P.berry,1.4));
  }
  function ballotScene(){return letter(43,99,1.03,-12,P.gold)+ballot(99,52,1.05,7)+sprig(225,146,.76,16)+pen(155,144,-30,.98);}
  function topologyScene(){return foldedMap(54,76,1.02,-7)+globe(169,92,1.08)+pen(136,157,-3,.9)+sprig(225,147,.6,18);}
  function reminderScene(){return book(40,119,1.08,-5,P.blue)+spiral(78,56,.93,3)+signalBell(180,109,1.08,-10)+sprig(226,147,.63,20);}
  function rhythmScene(){return ruler(45,138,.92,-7)+spiral(57,56,1.08,-7)+hourglass(182,105,1.08,8)+sprig(230,148,.63,17);}
  function archiveScene(){return stack(61,57,1.01,-8)+tray(97,91,1.16,4)+stamp(192,137,.61,-7)+sprig(229,148,.56,16);}
  function routeScene(){return foldedMap(53,70,1.28,-6)+dial(186,112,1.05,P.paper)+pen(77,154,-8,.81)+sprig(232,147,.61,13);}
  function letterScene(){return letter(48,84,1.42,-6,P.paper)+feather(194,134,1.03,0)+tickets(80,136,.65,4)+sprig(228,150,.48,15);}
  function overlaysScene(){return spiral(44,69,1.08,-12)+spiral(87,67,.96,6)+key(167,130,-12,.91)+sprig(226,147,.67,15);}
  function filingScene(){return tray(46,98,1.22,-5)+stack(94,51,.9,6)+lens(181,106,.86,7)+sprig(228,147,.60,14);}

  const scenes = {ballot:ballotScene,globe:topologyScene,reminder:reminderScene,rhythm:rhythmScene,archive:archiveScene,route:routeScene,letter:letterScene,overlays:overlaysScene,filing:filingScene,availability:availabilityScene,sharing:envelopeScene,privacy:privacyScene,integrations:integrationScene,import:importScene,search:searchScene,preferences:preferenceScene,recovery:recoverScene,zones:timeZoneScene,invite:invitationScene,study:studyScene};
  function draw(name) {
    const body = (scenes[name] || studyScene)();
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="15 26 252 151" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false" class="experience-illustration"><ellipse cx="139" cy="153" rx="95" ry="7" fill="'+P.shadow+'" opacity=".37"/>'+circle(192,62,25,P.gold,'none')+'<g opacity=".70">'+path('M36 139Q100 138 149 151T240 148','none',P.shadow,1.2)+path('M48 149Q103 149 131 154M187 156q25 1 49-1','none',P.shadow,.9)+'</g>'+body+'</svg>';
  }
  return {draw};
})();

  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const range = (length, callback) => Array.from({length}, (_, index) => callback(index)).join('');
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const sources = {
    googleAvailability:'https://support.google.com/calendar/answer/6294878?hl=en',
    googleBooking:'https://support.google.com/calendar/answer/11423292?hl=en',
    googleZones:'https://support.google.com/calendar/answer/37064?hl=en',
    googleReplies:'https://support.google.com/calendar/answer/37135?hl=en',
    googleAlerts:'https://support.google.com/calendar/answer/37242?hl=en',
    notionScheduling:'https://www.notion.com/help/availability-blocking-and-time-zones',
    notionBlocking:'https://www.notion.com/help/blocking',
    notionSetup:'https://www.notion.com/help/guides/getting-started-with-notion-calendar',
    outlookAssistant:'https://support.microsoft.com/en-us/outlook/use-the-scheduling-assistant-and-room-finder-for-meetings-in-outlook',
    outlookPoll:'https://support.microsoft.com/en-us/outlook/scheduling-poll-voting',
    fantasticalPoll:'https://flexibits.com/fantastical/help/proposals',
    fantasticalTravel:'https://flexibits.com/fantastical/help/travel-time',
    fantasticalSearch:'https://flexibits.com/fantastical/help/editing-events-and-tasks',
    fantasticalReplies:'https://flexibits.com/fantastical/help/invitations',
    morgenZones:'https://www.morgen.so/guides/manage-multiple-time-zones-in-your-calendar',
    googleSync:'https://developers.google.com/workspace/calendar/api/guides/sync',
    appleSync:'https://support.apple.com/en-us/102543',
    accessibility:'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements',
    picker:'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/',
    dates:'https://m3.material.io/components/date-pickers/',
    apple:'https://support.apple.com/guide/calendar/add-modify-or-delete-events-icalwr13-events/27.0/mac/27',
    sharing:'https://developers.google.com/workspace/calendar/api/concepts/sharing',
    ical:'https://www.rfc-editor.org/rfc/rfc5545.html'
  };
  const h = text => '<h2 class="cx-h2">'+escape(text)+'</h2>';
  const label = text => '<div class="cx-label">'+escape(text)+'</div>';
  const p = text => '<p class="cx-copy">'+escape(text)+'</p>';
  const item = (title, desc, trailing='', tone='') => '<div class="cx-item '+tone+'"><div><strong>'+escape(title)+'</strong><small>'+escape(desc)+'</small></div>'+trailing+'</div>';
  const box = (content, cls='') => '<section class="cx-box '+cls+'">'+content+'</section>';
  const action = (text, verb, value='', variant='secondary', extra='') => '<button type="button" class="lc-button is-'+variant+' cx-btn" data-cx="'+escape(verb)+'" data-value="'+escape(value)+'" '+extra+'>'+escape(text)+'</button>';
  const choose = (text, verb, val, active, meta='', accessibleName='') => '<button type="button" class="cx-choice'+(active?' cx-active':'')+
    '" data-cx="'+escape(verb)+'" data-value="'+escape(val)+'" aria-pressed="'+Boolean(active)+'"'+
    (accessibleName?' aria-label="'+escape(accessibleName)+'"':'')+'><span>'+escape(text)+'</span>'+(meta?'<small>'+escape(meta)+'</small>':'')+'</button>';
  const set = (buttons, name='Choices') => '<div class="cx-set" role="group" aria-label="'+escape(name)+'">'+buttons+'</div>';
  const icon = (ctx,key) => ctx.ui.icon(key,17);
  const art = name => '<div class="cx-art">'+ExperienceArt.draw(name)+'</div>';
  const aside = (artName,title,description,extra='') => '<aside class="cx-aside">'+art(artName)+h(title)+p(description)+extra+'</aside>';
  const split = (main, detail) => '<div class="cx-split"><div class="cx-main">'+main+'</div>'+detail+'</div>';
  const note = (ctx, glyph, title, detail) => '<div class="cx-note">'+icon(ctx,glyph)+'<div><strong>'+escape(title)+'</strong><small>'+escape(detail)+'</small></div></div>';
  const tableHints={
    'Participant availability':'Scroll sideways to compare all four candidate times.',
    'Responses by time':'Scroll sideways to compare all three times.',
    'Filtered calendar results':'Scroll sideways to see each study path and kind.',
    'Calendar sharing policies':'Scroll sideways to compare all access levels.',
    'Local times for six Kolkata starts':'Scroll sideways to compare cities and select a start.',
    'Conflicting fields':'Scroll sideways to compare both copies.',
    'Calendar import preview':'Scroll sideways to review times and select records.'
  };
  function table(headers,rows,caption='') {
    const name=caption||headers.join(', '),hintId='cx-hint-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
    const columns=headers.map(text=>'<th scope="col">'+escape(text)+'</th>').join('');
    const content=rows.map(row=>'<tr>'+row.map((value,i)=>i?'<td>'+value+'</td>':'<th scope="row">'+value+'</th>').join('')+'</tr>').join('');
    const hint=tableHints[caption]||'Scroll sideways to see every column.';
    return '<div class="cx-table-container"><div class="cx-table-hint" id="'+hintId+'" hidden><span aria-hidden="true">↔</span><span>'+escape(hint)+'</span></div>'+
      '<div class="cx-table-scroll" tabindex="0" role="region" aria-label="'+escape(name)+'"><table class="cx-table">'+
      (caption?'<caption class="lc-sr">'+escape(caption)+'</caption>':'')+'<thead><tr>'+columns+'</tr></thead><tbody>'+content+'</tbody></table></div></div>';
  }
  const badge = (text,tone='berry') => '<span class="cx-badge cx-'+tone+'">'+escape(text)+'</span>';
  const field = (name,control) => '<label class="cx-field"><span>'+escape(name)+'</span>'+control+'</label>';
  const select = (key,options,value) => '<select data-cx-input="'+key+'">'+options.map(pair=>'<option value="'+escape(pair[0])+'"'+(String(pair[0])===String(value)?' selected':'')+'>'+escape(pair[1])+'</option>').join('')+'</select>';
  const commit = (ctx, text, key='saved') => {const previous=ctx.state[key];ctx.state[key]=true;ctx.redraw();ctx.notify(text,()=>{ctx.state[key]=previous;ctx.redraw();});};
  const pick = (ctx,key,val) => {ctx.state[key]=val;ctx.state.saved=false;ctx.redraw();};
  const receipt = (ctx,title,detail) => '<div class="cx-receipt" role="status">'+icon(ctx,'check')+'<div><strong>'+escape(title)+'</strong><span>'+escape(detail)+'</span></div></div>';
  const clock = min => String(Math.floor((min+1440)%1440/60)).padStart(2,'0')+':'+String((min+1440)%60).padStart(2,'0');
  const rowButtons = (items,key,selected) => set(items.map((item,i)=>choose(item[0],key,i,i===selected,item[1])).join(''));
  const bands = (head,rows,from,to,step=60) => {
    const tickValues=[];
    for(let value=from;value<=to;value+=step)tickValues.push(value);
    if(tickValues.at(-1)!==to)tickValues.push(to);
    const percent=value=>(value-from)*100/(to-from);
    const ticks=tickValues.map((value,i)=>'<time class="cx-tick-'+(i===0?'start':i===tickValues.length-1?'end':'inner')+
      '" style="left:'+percent(value)+'%">'+(value===1440?'24:00':clock(value))+'</time>').join('');
    const axis='<div class="cx-band-axis"><span></span><div>'+ticks+'</div></div>';
    const tracks=rows.map(([title,segments])=>{
      const slots=segments.map(([start,end,tone,title])=>{
        const full=title+', '+clock(start)+'–'+clock(end);
        return '<span class="cx-band-block cx-'+tone+'" style="left:'+percent(start)+'%;width:'+(end-start)*100/(to-from)+
          '%" title="'+escape(full)+'"><i>'+escape(title)+'</i></span>';
      }).join('');
      return '<div class="cx-band-row"><strong>'+escape(title)+'</strong><div class="cx-band-track">'+slots+'</div></div>';
    }).join('');
    return '<div class="cx-bands" style="--cx-band-step:'+step*100/(to-from)+'%" role="group" aria-label="'+escape(head)+'">'+axis+tracks+'</div>';
  };
  const axisLegend = entries => '<div class="cx-legend">'+entries.map(([key,text])=>'<span><i class="cx-'+key+'"></i>'+escape(text)+'</span>').join('')+'</div>';
  const dayStrip = (selected,verb,days=5) => '<div class="cx-daystrip" role="group" aria-label="Week of 9 November 2026">'+range(days,i=>
    '<button type="button" class="'+(i===selected?'cx-day-selected':'')+'" aria-pressed="'+(i===selected)+'" aria-label="'+
    ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][i]+' '+(9+i)+' November 2026" data-cx="'+verb+'" data-value="'+i+'">'+
    '<small>'+weekdays[i]+'</small><strong>'+(9+i)+'</strong></button>')+'</div>';
  const listing = entries => '<ol class="cx-list">'+entries.map(([prefix,title,meta])=>'<li><span>'+escape(prefix)+'</span><div><strong>'+escape(title)+'</strong><small>'+escape(meta)+'</small></div></li>').join('')+'</ol>';
  const footer = (summary,actionHtml) => '<div class="cx-footer"><span>'+escape(summary)+'</span><div>'+actionHtml+'</div></div>';
  function analogFace(minutes, endMinutes=null, tone='berry') {
    const colors={berry:['#a8476d','#f3d7df','#783c55'],gold:['#bd8a3c','#f5deb0','#795823'],sage:['#668c76','#d7e5d9','#496753'],blue:['#6484aa','#d9e5ed','#4b637e']};
    const [ink,wash,edge]=colors[tone]||colors.berry;
    const point=(angle,r)=>[50+r*Math.sin(angle*Math.PI/180),50-r*Math.cos(angle*Math.PI/180)];
    const minuteAngle=minutes%60*6,hourAngle=(minutes%720)/2;
    const hand=(a,r)=>{const [x,y]=point(a,r);return 'M50 50L'+x.toFixed(2)+' '+y.toFixed(2);};
    let wedge='';
    if(endMinutes!==null&&endMinutes>minutes){
      const delta=(endMinutes-minutes)*.5,b=point(hourAngle+delta,32),a=point(hourAngle,32);
      wedge='<path d="M50 50L'+a.join(' ')+'A32 32 0 '+(delta>180?1:0)+' 1 '+b.join(' ')+'Z" fill="'+wash+'" stroke="'+ink+'" stroke-width="1.2"/>';
    }
    const ticks=range(60,i=>'<path d="M50 12v'+(i%5===0?6:2.4)+'" transform="rotate('+(i*6)+' 50 50)" stroke="'+(i%5===0?edge:'#cbbdae')+'" stroke-width="'+(i%5===0?'1.7':'.7')+'"/>');
    return '<svg viewBox="0 0 100 100" class="cx-clockface" aria-hidden="true" focusable="false"><ellipse cx="51" cy="91" rx="36" ry="4" fill="#b8a99b" opacity=".3"/>'+
      '<circle cx="50" cy="50" r="42" fill="'+wash+'" stroke="'+edge+'" stroke-width="2"/><circle cx="50" cy="50" r="37.5" fill="#fffaf0" stroke="'+edge+'" stroke-width=".8"/>'+
      wedge+ticks+'<path d="'+hand(hourAngle,19)+'" fill="none" stroke="'+edge+'" stroke-width="3.5" stroke-linecap="round"/>'+
      '<path d="'+hand(minuteAngle,29)+'" fill="none" stroke="'+ink+'" stroke-width="1.8" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="'+ink+'"/>'+
      '<path d="M22 25q4-5 10-8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
  }
  function seatingFigure(people) {
    const chairs=people.map((yes,i)=>{
      const x=[30,84,138][i],base=yes?'#b6d1be':'#ead39e',line=yes?'#547961':'#8c6d31';
      return '<g transform="translate('+x+' 0)"><path d="M-12 26q0-5 5-5H8q5 0 5 5l-1 13h-23z" fill="'+base+'" stroke="'+line+'" stroke-width="1.5"/>'+
        '<path d="M-13 38h27v5h-27zM-9 43v11m19-11v11" fill="'+base+'" stroke="'+line+'" stroke-width="1.3"/>'+
        '<path d="'+(yes?'M-4 29l3 3 6-7':'M-4 29h8')+'" stroke="'+line+'" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
    }).join('');
    return '<svg class="cx-seats" viewBox="0 0 168 58" aria-hidden="true" focusable="false"><path d="M9 56q77-10 152-1" fill="none" stroke="#d2c5b6" stroke-width="2"/>'+chairs+
      '<path d="M14 34l136-1 6 5-140 2z" fill="#ecdfc9" stroke="#766359" stroke-width="1.2"/><path d="m26 40-2 12m119-12 3 12" stroke="#766359" stroke-width="2"/>'+
      '<path d="m66 30 17-2 9 3-18 2z" fill="#b98399" stroke="#765263" stroke-width=".7"/>'+
      '<path d="M104 33l-2-8 6-1 2 8z" fill="#e5be82" stroke="#8a704b" stroke-width=".7"/></svg>';
  }
  function ballotMark(answer='') {
    const mark=answer==='Yes'?'M32 33l6 7 14-16':answer==='No'?'M32 26l17 17m0-17-17 17':answer==='Maybe'?'M33 34h16':'M33 34h2m6 0h2m6 0h2';
    return '<svg viewBox="0 0 83 60" class="cx-ballot-art" aria-hidden="true"><path d="M11 49l52-8 12 4-51 10z" fill="#d1c2b4" opacity=".5"/>'+
      '<path d="M13 12l50-5 4 37-50 5z" fill="#eecbd0" stroke="#805a66" stroke-width="1.2"/><path d="M20 8l47 1-1 35-47-2Z" fill="#fff9ed" stroke="#766359" stroke-width="1.3"/>'+
      '<path d="M21 9l45 1v7l-46-1z" fill="#788cb0"/><path d="M25 21l12 .3m-12 3 8 .3" stroke="#d0c1b5" stroke-width="1"/>'+
      '<path d="'+mark+'" stroke="#8c4261" fill="none" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function subjectPlate(pathName) {
    const axes='<path d="M18 47h82M34 55V9" stroke="#a99b92" fill="none" stroke-width="1.1"/>';
    const shapes={
      'Real Analysis':axes+'<path d="M37 42h45v-15H37Z" fill="#e8cfdb"/><path d="M23 51c12-3 19-19 30-18s15 12 30-13 17-9 21-11" stroke="#974368" stroke-width="2.6" fill="none"/><path d="M50 52V31m24 21V29" stroke="#a86b85" stroke-dasharray="2 3"/><circle cx="58" cy="34" r="3" fill="#efc071" stroke="#8d6741"/>',
      'Topology':'<ellipse cx="61" cy="32" rx="35" ry="18" transform="rotate(-12 61 32)" fill="#c9cae1" stroke="#69698c" stroke-width="1.5"/><ellipse cx="61" cy="31" rx="17" ry="6" transform="rotate(-12 61 31)" fill="#fcf8ec" stroke="#69698c"/><path d="M28 34q16-21 36-21m-27 31q-2-8 7-15m14 20q-7-7 0-13m16 9q-6-6-1-14m10 9q-4-8-2-15" stroke="#8389a6" stroke-width=".9" fill="none"/><circle cx="39" cy="24" r="3" fill="#b86887"/>',
      'Linear Algebra':axes+'<path d="M35 46l24-24 34 4-24 23z" fill="#c5d9c5" stroke="#6d8c70"/><path d="M35 46l24-24m-7 3 7-3-2 8M35 46l34 3m-6-4 6 4-7 2" fill="none" stroke="#695b82" stroke-width="2"/><path d="M47 35l35 3m-29 9 24-23" fill="none" stroke="#88a28e" stroke-width="1"/>',
      'Personal':'<path d="M27 12l52 5-3 35-52-5z" fill="#f0d8bc" stroke="#8f7457" stroke-width="1.5"/><path d="M30 9l54 4-3 34-53-3z" fill="#fff8e8" stroke="#8f7457" stroke-width="1.2"/><path d="M30 20l52 4m-38-18-1 10m28-8-1 10" stroke="#9e5772" stroke-width="2.2"/><circle cx="60" cy="33" r="6" fill="#c67d97"/>'};
    return '<svg class="cx-subject-plate" viewBox="0 0 120 62" aria-hidden="true"><rect x="1" y="1" width="118" height="60" rx="6" fill="#faf4e8" stroke="#d5c8bc"/>'+shapes[pathName]+'</svg>';
  }

  function specimen(name, title, detail, setting = '') {
    return '<div class="cx-specimen '+escape(setting)+'"><div class="cx-specimen-copy">'+
      h(title)+p(detail)+'</div>'+art(name)+'</div>';
  }
  function initials(name) {
    return name==='You'?'Y':name.split(' ').map(word=>word[0]).slice(0,2).join('');
  }
  function groupMarks(ctx, available) {
    return '<div class="cx-groupmarks" role="img" aria-label="'+escape(available.map((v,i)=>participants[i]+(v?' available':' busy')).join(', '))+'">'+
      available.map((yes,i)=>'<span class="cx-personmark '+(yes?'is-free':'is-busy')+'" title="'+
        escape(participants[i]+(yes?' available':' busy'))+'">'+ctx.ui.avatar(initials(participants[i]),yes?'sage':'gold')+
        '<i aria-hidden="true">'+(yes?'✓':'–')+'</i></span>').join('')+'</div>';
  }
  function page(ctx,title,eyebrow,description,body) {
    return '<div class="lc-page cx-page cx-device-'+escape(ctx.device)+' cx-screen-'+ctx.v+'">'+ctx.ui.heading(title,eyebrow,description)+body+'</div>';
  }
  function variants(rows) { return rows.map(([name,layout,idea,tradeoff])=>({name,layout,idea,tradeoff})); }
  function register(id, slug, title, summary, refs, variantsList, renderer, behavior) {
    L.register({id,slug,title,group:'Calendar connections',route:'/calendar/'+slug,summary,sources:refs.map(s=>sources[s]),variants:variants(variantsList),
      render(ctx){return renderer(ctx);},
      bind(ctx){
        const restore = fn => {const active=ctx.doc.activeElement;const target=active?.closest?.('[data-cx],[data-cx-input]');const data=target?[target.getAttribute('data-cx'),target.getAttribute('data-cx-input'),target.getAttribute('data-value'),target.localName]:null;fn();if(!data||ctx.doc.activeElement?.closest?.('[role=dialog],dialog'))return;const found=Array.from(ctx.root.querySelectorAll('[data-cx],[data-cx-input]')).find(el=>el.getAttribute('data-cx')===data[0]&&el.getAttribute('data-cx-input')===data[1]&&el.getAttribute('data-value')===data[2]&&el.localName===data[3]);if(!ctx.doc.activeElement||ctx.doc.activeElement===ctx.doc.body){
          const fallback=ctx.root.querySelector('.cx-receipt,[data-cx="reset"],.cx-searchheading h2,.lc-heading h1');
          const focusTarget=found&&!found.disabled?found:fallback;
          if(focusTarget){if(!focusTarget.matches('button,input,select,textarea,a,[tabindex]'))focusTarget.tabIndex=-1;focusTarget.focus({preventScroll:true});}
        }};
        ctx.on(ctx.root,'click',event=>{
          const el=event.target.closest('[data-cx]');if(!el||!ctx.root.contains(el)||el.disabled)return;
          restore(()=>behavior(ctx,el.dataset.cx,el.dataset.value,el));
        });
        if(id===40&&ctx.v===0)ctx.on(ctx.root,'input',event=>{
          const input=event.target.closest('[data-cx-input="firstTitle"]');if(input)behavior(ctx,'firstTitle',input.value,input);
        });
        ctx.on(ctx.root,'change',event=>{
          const el=event.target.closest('[data-cx-input]');if(el)restore(()=>behavior(ctx,el.dataset.cxInput,el.value,el));
        });
        ctx.on(ctx.root,'submit',event=>{
          const el=event.target.closest('form[data-cx-form]');if(!el)return;event.preventDefault();behavior(ctx,el.dataset.cxForm,'',el);
        });
        const scrollTables=Array.from(ctx.root.querySelectorAll('.cx-table-scroll'));
        if(scrollTables.length){
          const updateHints=()=>scrollTables.forEach(region=>{
            const hint=region.previousElementSibling,scrollable=region.scrollWidth>region.clientWidth+1;
            hint.hidden=!scrollable;region.tabIndex=scrollable?0:-1;
            if(scrollable)region.setAttribute('aria-describedby',hint.id);else region.removeAttribute('aria-describedby');
          });
          updateHints();
          if(ctx.win.ResizeObserver){
            const observer=new ctx.win.ResizeObserver(updateHints);
            scrollTables.forEach(region=>observer.observe(region));
            return ()=>observer.disconnect();
          }
          ctx.on(ctx.win,'resize',updateHints);
        }
      }});
  }
  const conflictPlans=[
    {label:'Move project meeting',time:'16:00–16:45',a:[900,960],b:[960,1005],note:'Starts as the other commitment ends.'},
    {label:'Start the commitment earlier',time:'14:15–15:15',a:[855,915],b:[915,960],note:'Keeps the project meeting at 15:15.'},
    {label:'Leave a 15-minute break',time:'16:15–17:00',a:[900,960],b:[975,1020],note:'Adds a quarter hour between both blocks.'}
  ];
  const conflictVariants=[
    ['Overlap ruler','Two timed lanes','Read both blocks against a common time scale and choose where to move one.','Precise when start times are close. The two lanes take vertical space.'],
    ['Block comparison','Side-by-side event briefs','Read the obligations and pick which one can move.','Preserves each title and duration, with less emphasis on the whole day.'],
    ['Replacement windows','Original-to-proposed interval ledger','Compare the old and new times for three compatible moves, then select one.','Fast when the proposed moves fit.'],
    ['Before and after','Paired timeline','Compare the current and proposed sequence before applying a change.','Makes the change explicit and repeats the two source events.'],
    ['Constraint worksheet','Protection choices and revised schedule','Choose a block or break to protect, then inspect and apply the resulting schedule.','Useful for a first conflict and slower for experienced planners.']
  ];
  register(28,'resolve-conflicts','Resolve conflicts','Choose which Tuesday block moves and inspect the resulting schedule.',['fantasticalSearch','accessibility','notionScheduling'],conflictVariants,ctx=>{
    const idx=ctx.state.choice??0,saved=ctx.state.saved,plan=conflictPlans[idx],time=(pair)=>clock(pair[0])+'–'+clock(pair[1]);
    const rows=(changed)=>[['Other commitment',[[...(changed?plan.a:[900,960]),'gold','Busy']]],['Project meeting',[[...(changed?plan.b:[915,960]),'berry','Project']]]];
    const timeline=(changed,preview=false)=>{const lanes=rows(changed);if(preview){const moved=idx===1?plan.a:plan.b;lanes.push(['Proposed move',[[...moved,'proposed',idx===1?'Other commitment':'Project meeting']]]);}return bands('Tuesday blocks',lanes,840,1020,60);};
    const options=conflictPlans.map((v,i)=>choose(v.label,'plan',i,idx===i,v.time));
    const save=action(saved?'Applied in preview':'Apply move','apply','',saved?'secondary':'primary',''+(saved?'disabled':''));
    const result=saved?receipt(ctx,'Overlap resolved',time(plan.a)+' and '+time(plan.b)):'';
    const side=aside('availability','Tuesday, 10 November','Both blocks belong to your personal calendar.',note(ctx,'clock','45 minutes','Original overlap · 15:15–16:00'));
    let body;
    if(ctx.v===0)body=split(box(label(saved?'Revised schedule':'Original schedule')+h('Tuesday afternoon')+timeline(saved,!saved)+axisLegend([['gold','Other commitment'],['berry','Project meeting'],...(!saved?[['proposed','Proposed move']]:[])])+h('Move to')+set(options.join(''))+footer(plan.note,save)),side);
    if(ctx.v===1)body=box('<div class="cx-duet">'+[['Other commitment','15:00–16:00','60 minutes','gold'],['Project meeting','15:15–16:00','45 minutes','berry']].map(([t,tm,m,c])=>'<article class="cx-brief cx-'+c+'">'+analogFace(c==='gold'?900:915,960,c)+badge(m,c)+h(t)+'<div class="cx-bigtime">'+tm+'</div>'+p('Personal · Tuesday 10 November')+'</article>').join('')+'</div>'+h('Which block can move?')+set(options.join(''))+footer(plan.note,save));
    if(ctx.v===2) {
      const replacements=conflictPlans.map((option,i)=>{
        const moved=i===1?option.a:option.b;
        const origin=i===1?[900,960]:[915,960];
        return '<article class="cx-replacement"><div><strong>'+option.label+'</strong><small>'+option.note+'</small></div>'+
          '<div class="cx-changeinterval"><del>'+time(origin)+'</del><span aria-hidden="true">→</span><ins>'+time(moved)+'</ins></div>'+
          choose(i===idx?'Selected':'Use this time','plan',i,i===idx)+'</article>';
      }).join('');
      body=box(specimen('rhythm','Three available moves','Compare the original and replacement times for Tuesday’s two commitments.')+
        '<div class="cx-replacements">'+replacements+'</div>'+footer('Tuesday 10 November · Asia/Kolkata',save),'cx-docket');
    }
    if(ctx.v===3)body=box('<div class="cx-change-head">'+art('rhythm')+'<div>'+h('Compare the revision')+p('Both views use the same Tuesday afternoon scale.')+'</div></div>'+set(options.join(''))+footer(plan.note,save)+'<div class="cx-compare-time"><div>'+label('Before')+timeline(false)+'</div><div>'+label('After')+timeline(true)+'</div></div>');
    if(ctx.v===4) {
      const constraints=[['Keep the other commitment','Move Project meeting'],['Keep the project meeting','Move Other commitment'],['Keep a break','Leave 15 minutes between blocks']];
      const choices=constraints.map(([t,m],i)=>choose(t,'plan',i,i===idx,m)).join('');
      body=box('<div class="cx-workhead">'+art('study')+'<div>'+label('Repair worksheet')+h('What do you want to protect?')+
        p('Select a constraint to build a revised two-block schedule.')+'</div></div>'+
        set(choices,'Scheduling constraint')+h('Revised Tuesday')+
        '<div class="cx-runofshow">'+[[plan.a,'Other commitment','gold'],[plan.b,'Project meeting','berry']].map(([t,n,c])=>
          '<article class="cx-runitem cx-'+c+'"><time>'+time(t)+'</time><strong>'+n+'</strong></article>').join('')+'</div>'+
        footer('The two original durations are preserved.',save),'cx-worksheet');
    }
    return page(ctx,'Resolve a conflict','Tuesday 10 November',saved?'The revised Tuesday schedule preserves the duration of both blocks.':'Other commitment and Project meeting overlap from 15:15 to 16:00.',result+body);
  },(ctx,verb,val)=>{if(verb==='plan')pick(ctx,'choice',+val);if(verb==='apply')commit(ctx,'Moved the block in this preview.');});

  const participants=['You','Mira Sen','Ishan Rao'];
  const slots=[
    {day:'Tue 10 Nov',start:735,end:785,availability:[true,true,true]},
    {day:'Wed 11 Nov',start:840,end:890,availability:[true,true,false]},
    {day:'Thu 12 Nov',start:900,end:950,availability:[true,true,true]},
    {day:'Fri 13 Nov',start:900,end:950,availability:[true,false,true]}
  ];
  const slotName=s=>s.day+' · '+clock(s.start)+'–'+clock(s.end);
  const count=s=>s.availability.filter(Boolean).length;
  const slotChoice=(idx,key='slot')=>set(slots.map((s,i)=>choose(s.day,key,i,i===idx,clock(s.start)+'–'+clock(s.end))).join(''),'Suggested times');
  register(29,'find-shared-time','Find shared time','Compare the study group’s overlapping availability for a 50-minute session.',['googleAvailability','outlookAssistant'],[
    ['Availability matrix','People by proposal','Inspect each member’s availability for four candidate intervals.','Exposes missing availability and requires horizontal comparison.'],
    ['Compatible openings','Ranked interval list','Start with intervals everyone can attend, then inspect exceptions.','Best for a quick shortlist.'],
    ['Week sweep','Date-first day selector','Choose a day, then inspect that day’s group availability.','Suitable when one day is flexible and preferred.'],
    ['Attendee lanes','Required participants and time tracks','Mark study partners as required or optional and find the next candidate that fits the required group.','Shows whose attendance affects the choice.'],
    ['Slot dossier','Candidate briefing card','Step through one proposal at a time and inspect the participants.','Keeps the mobile view focused and serializes comparison.']
  ],ctx=>{
    const idx=ctx.state.slot??0,s=slots[idx],members=s.availability.map((free,i)=>item(participants[i],free?'Available for 50 minutes':'Busy during this window',badge(free?'Free':'Busy',free?'sage':'gold'))).join('');
    const save=action(ctx.state.saved?'Draft saved':'Save meeting draft','apply','',ctx.state.saved?'secondary':'primary',ctx.state.saved?'disabled':'');
    const side=aside('availability','Topology study group','Find a 50-minute block for three people in Asia/Kolkata.',note(ctx,'users','3 participants','You, Mira Sen and Ishan Rao'));
    const foot=footer(slotName(s)+' · '+count(s)+'/3 free',save);
    let body;
    if(ctx.v===0)body=split(box(h('Compare candidate times')+table(['Person',...slots.map(x=>x.day)],participants.map((person,i)=>[escape(person),...slots.map((v,j)=>choose(v.availability[i]?'Free':'Busy','slot',j,j===idx,clock(v.start),person+', '+slotName(v)+', '+(v.availability[i]?'free':'busy')))]),'Participant availability')+foot),side);
    if(ctx.v===1) {
      const card=i=>'<article class="cx-opening"><div class="cx-opening-date"><small>'+slots[i].day.split(' ')[0]+'</small><b>'+slots[i].day.split(' ')[1]+'</b></div>'+
        '<div><strong>'+clock(slots[i].start)+'–'+clock(slots[i].end)+'</strong><small>'+
        (count(slots[i])===3?'All participants are available.':participants[slots[i].availability.indexOf(false)]+' is busy during this window.')+'</small></div>'+
        groupMarks(ctx,slots[i].availability)+choose(idx===i?'Selected':'Select time','slot',i,idx===i)+'</article>';
      body=box(specimen('overlays','Shared openings','Four possible 50-minute study sessions, grouped by the number of free participants.')+
        '<div class="cx-opening-groups"><section>'+label('Everyone free')+card(0)+card(2)+'</section>'+
        '<section>'+label('Two of three free')+card(1)+card(3)+'</section></div>'+foot,'cx-docket');
    }
    if(ctx.v===2)body=box(h('Available days')+'<div class="cx-daycards">'+slots.map((o,i)=>'<button type="button" class="cx-daycard '+(i===idx?'cx-active':'')+'" data-cx="slot" data-value="'+i+'" aria-pressed="'+(i===idx)+'"><small>'+o.day.split(' ')[0]+'</small><b>'+o.day.split(' ')[1]+'</b><span>'+count(o)+' of 3 free</span>'+seatingFigure(o.availability)+'<i style="width:'+count(o)/3*100+'%"></i></button>').join('')+'</div>'+foot+'<div class="cx-decision">'+h(slotName(s))+members+'</div>');
    if(ctx.v===3) {
      const required=ctx.state.required??[true,true,true],n=required.filter(Boolean).length,available=required.filter((yes,i)=>yes&&s.availability[i]).length;
      const people=participants.slice(1).map((name,k)=>choose(name,'required',k+1,required[k+1],required[k+1]?'Required':'Optional')).join('');
      const lanes=participants.map((name,i)=>[name,[[s.start-30,s.start,'mist','Not checked'],[s.start,s.end,s.availability[i]?'sage':'gold',s.availability[i]?'Free':'Busy'],[s.end,s.end+30,'mist','Not checked']]]);
      body=box(specimen('availability','Required attendees','You are included in every proposal. Choose which partners must be free.')+
        '<div class="cx-attendee-filter">'+set(people,'Required study partners')+action('Next matching time','nextMatch')+'</div>'+slotChoice(idx)+
        bands('Availability around the proposed time',lanes,s.start-30,s.end+30,55)+axisLegend([['sage','Free'],['gold','Busy'],['mist','Outside checked window']])+
        footer(available+' of '+n+' required participants available · '+slotName(s),save),'cx-required-lanes');
    }
    if(ctx.v===4) {
      const people=s.availability.map((yes,i)=>'<div class="cx-person-state">'+ctx.ui.avatar(initials(participants[i]),yes?'sage':'gold')+
        '<strong>'+participants[i]+'</strong>'+badge(yes?'Available':'Busy',yes?'sage':'gold')+'</div>').join('');
      body=box('<div class="cx-appointment"><div class="cx-appointment-stub">'+art('availability')+
        label('Topology study group')+h('Candidate '+(idx+1)+' of 4')+'</div>'+
        '<div class="cx-appointment-main">'+label(s.day)+'<div class="cx-hero-time">'+clock(s.start)+'–'+clock(s.end)+'</div>'+
        p('50 minutes · Asia/Kolkata')+'<div class="cx-people-line">'+people+'</div></div></div>'+
        footer(count(s)+' of 3 participants available',action('Previous','slot',(idx+3)%4)+action('Next','slot',(idx+1)%4)+save),'cx-ticketcanvas');
    }
    return page(ctx,'Find shared time','Study together','Compare four openings for the Topology study group.',(ctx.state.saved?receipt(ctx,'Meeting draft saved',slotName(s)+' · local preview'):'')+body);
  },(ctx,verb,val)=>{if(verb==='slot')pick(ctx,'slot',+val);if(verb==='required'){const required=[...(ctx.state.required??[true,true,true])];required[+val]=!required[+val];pick(ctx,'required',required);}
    if(verb==='nextMatch'){const current=ctx.state.slot??0,required=ctx.state.required??[true,true,true];for(let d=1;d<=slots.length;d++){const i=(current+d)%slots.length;if(required.every((yes,n)=>!yes||slots[i].availability[n])){pick(ctx,'slot',i);break;}}}
    if(verb==='apply')commit(ctx,'Saved the proposed study-group time locally.');});

  const pollSlots=slots.slice(0,3), votesBase=[['Yes','Maybe','Yes'],['Yes','Yes','No']];
  const voteOptions=['Yes','Maybe','No'];
  register(30,'scheduling-poll','Scheduling poll','Compare proposed seminar times and record a local ballot.',['fantasticalPoll','outlookPoll'],[
    ['Group ballot','Vote matrix','Compare every participant’s response across three proposed times.','Works best with a small seminar group.'],
    ['Ballot cards','Option cards','Choose a response for each candidate directly on its card.','Larger targets take more room.'],
    ['Candidate inspector','Selected proposal and votes','Select one candidate and review people’s replies.','Good for understanding low availability.'],
    ['Live ranking','Ranked vote bars','See how each reply changes the leading choice.','Prioritizes the group preference over the calendar context.'],
    ['One vote at a time','Sequential voting','Respond to one date at a time and move through the ballot.','Fits narrow screens; users inspect options serially.']
  ],ctx=>{
    const st=ctx.state,idx=st.slot??0,votes=st.votes??['','',''],voteBtns=i=>set(voteOptions.map(v=>choose(v,'vote',i+'|'+v,votes[i]===v)).join(''),'Your response for '+pollSlots[i].day);
    const tally=(i,response)=>[votesBase[0][i],votesBase[1][i],votes[i]].filter(v=>v===response).length;
    const total=votes.filter(Boolean).length,save=action(st.saved?'Ballot saved':'Save my ballot','apply','',st.saved?'secondary':'primary',!total||st.saved?'disabled':'');
    const footerHtml=footer(total+' of 3 options answered',save);
    const side=aside('ballot','Compactness seminar','Mira proposed three times for a 50-minute study session.',note(ctx,'users','3 voters','Mira Sen, Ishan Rao and you'));
    let body;
    if(ctx.v===0)body=split(box(h('Seminar ballot')+table(['Participant',...pollSlots.map(x=>x.day+' '+clock(x.start))],[...['Mira Sen','Ishan Rao'].map((name,k)=>[name,...votesBase[k].map(v=>badge(v,v==='Yes'?'sage':v==='No'?'mist':'gold'))]),['You',...pollSlots.map((_,i)=>voteBtns(i))]],'Responses by time')+footerHtml,'cx-ballot-grid'),side);
    if(ctx.v===1) {
      const activity=st.voteHistory??[];
      const recent=activity.length?'<div class="cx-ballot-history">'+label('Your recent responses')+activity.slice(-3).reverse().map(v=>item(pollSlots[v.index].day,clock(pollSlots[v.index].start),badge(v.before?v.before+' → '+v.answer:v.answer,v.answer==='Yes'?'sage':v.answer==='Maybe'?'gold':'mist'))).join('')+'</div>':'';
      const cards=pollSlots.map((s,i)=>'<article class="cx-optioncard"><div class="cx-ballot-card-head"><div>'+label(s.day)+'<div class="cx-ballot-time">'+clock(s.start)+'–'+clock(s.end)+'</div></div>'+ballotMark(votes[i])+'</div><div class="cx-ballot-card-answer">'+badge(tally(i,'Yes')+' yes','sage')+voteBtns(i)+'</div></article>').join('');
      body=box('<div class="cx-ballot-cards-head"><div>'+h('Your seminar ballot')+p('50-minute session · Asia/Kolkata')+'</div></div><div class="cx-cards3">'+cards+'</div>'+footerHtml+recent,'cx-ballot-cards');
    }
    if(ctx.v===2)body=split(box(h('Candidate time')+set(pollSlots.map((s,i)=>choose(s.day,'slot',i,i===idx,clock(s.start))).join(''))+h(slotName(pollSlots[idx]))+item('Mira Sen','Organizer',badge(votesBase[0][idx]))+item('Ishan Rao','Study partner',badge(votesBase[1][idx]))+h('Your response')+voteBtns(idx)+footerHtml),side);
    if(ctx.v===3) {
      const rank=[0,1,2].sort((a,b)=>tally(b,'Yes')-tally(a,'Yes')||tally(b,'Maybe')-tally(a,'Maybe')||a-b);
      const scores=rank.map(i=>{
        const bands=['Yes','Maybe','No'].map((v,k)=>'<i class="cx-vote-'+k+'" style="width:'+tally(i,v)/3*100+'%"></i>').join('');
        return '<article class="cx-score"><div><strong>'+pollSlots[i].day+'</strong><small>'+clock(pollSlots[i].start)+'–'+clock(pollSlots[i].end)+'</small></div>'+
          '<div class="cx-score-plot"><div class="cx-stackbar">'+bands+'</div><small>'+tally(i,'Yes')+' yes · '+tally(i,'Maybe')+' maybe · '+tally(i,'No')+' no</small></div>'+
          voteBtns(i)+'</article>';
      }).join('');
      body=box(specimen('ballot','Preference ranking','Your ballot updates the ordering. Ties are separated by tentative responses, then date.')+
        '<div class="cx-scores">'+scores+'</div>'+footerHtml,'cx-docket');
    }
    if(ctx.v===4) {
      const progress='<div class="cx-ballot-tabs">'+pollSlots.map((x,i)=>choose(x.day,'slot',i,i===idx,votes[i]||'Unanswered')).join('')+'</div>';
      body=box('<div class="cx-ballot-top">'+art('ballot')+'<div>'+label('Compactness seminar')+
        h('Your ballot')+p('Choose a response for each of the three study-group openings.')+'</div></div>'+
        progress+'<div class="cx-feature-time">'+label('Option '+(idx+1)+' of 3')+
        '<div class="cx-hero-time">'+clock(pollSlots[idx].start)+'–'+clock(pollSlots[idx].end)+'</div>'+
        p(pollSlots[idx].day+' · Asia/Kolkata')+'</div>'+voteBtns(idx)+
        footer(total+' of 3 answered',action('Previous','slot',(idx+2)%3)+action('Next','slot',(idx+1)%3)+save),'cx-ballot-sheet');
    }
    return page(ctx,'Scheduling poll','Topology study group','Choose Yes, Maybe or No for each proposed time.',(st.saved?receipt(ctx,'Ballot saved locally',total+' options answered in this preview'):'')+body);
  },(ctx,verb,val)=>{if(verb==='slot'){ctx.state.slot=+val;ctx.redraw();}if(verb==='vote'){const [i,v]=val.split('|');const a=[...(ctx.state.votes??['','',''])];if(a[+i]===v)return;ctx.state.voteHistory=[...(ctx.state.voteHistory??[]),{index:+i,before:a[+i],answer:v}];a[+i]=v;pick(ctx,'votes',a);}if(verb==='apply')commit(ctx,'Saved your ballot in this preview.');});
  const services=[['Proof clinic',25],['Problem session',50],['Seminar prep',90]];
  const bookTimes=[[660,790,975],[735,805,970],[615,835,990],[630,735,990],[640,900,970]];
  function bookingSelection(state) {
    const day=state.day??0,service=state.service??1,index=state.time??0;
    const start=bookTimes[day][index],end=start+services[service][1];
    return {day,service,index,start,end,id:[day,service,start,end].join('-')};
  }
  function overlappingReservation(records,day,start,end) {
    return records.find(record=>record.day===day&&record.start<end&&start<record.end);
  }
  function bookingRestriction(records,limit,day,start,end) {
    const local=overlappingReservation(records,day,start,end);
    if(local)return {label:'Occupied in preview',detail:'Another sample reservation overlaps this interval.',local};
    const meeting=conflictingBlocks(9+day,start,end)[0];
    if(meeting)return {label:'Your calendar conflict',detail:'Your calendar has '+meeting.title+' ('+clock(meeting.start)+'–'+clock(meeting.end)+') during this opening.'};
    if(records.filter(r=>r.day===day).length>=limit)return {label:'Daily limit reached',detail:'Mira’s sample booking page is limited to '+limit+' appointment'+(limit===1?'':'s')+' on this day.'};
    return null;
  }
  function reservationLabel(record) {
    return weekdays[record.day]+' '+(9+record.day)+' Nov · '+clock(record.start)+'–'+clock(record.end);
  }
  register(31,'booking-availability','Booking availability','Preview the study booking page and reserve an example interval locally.',['notionScheduling','googleBooking','dates'],[
    ['Appointment picker','Day ribbon and available starting times','Choose a date and appointment length, then reserve a locally available time.','Simple for a visitor who knows their desired day.'],
    ['Week of openings','Weekday appointment inventory','Compare exact start and end times across five days. Occupied slots show existing local reservations.','Surfaces many dates at once.'],
    ['Session menu','Duration-led service cards','Select an appointment type before choosing a compatible opening.','Shows what a visitor can book.'],
    ['Page preview','Host restrictions and visitor preview','Change the appointment type or daily limit and inspect which openings remain reservable in the visitor view.','Helps an organizer verify the offering.'],
    ['Booking slip','One booking summary','Assemble the service, date and starting time on a ticket.','Keeps the proposed booking visible as inputs change.']
  ],ctx=>{
    const st=ctx.state,day=st.day??0,service=st.service??1,time=st.time??0,duration=services[service][1],start=bookTimes[day][time],period=clock(start)+'–'+clock(start+duration),date=weekdays[day]+' '+(9+day)+' Nov';
    const selectedBooking=bookingSelection(st),reservations=st.reservations??[];
    const limit=st.dailyLimit??3,conflict=bookingRestriction(reservations,limit,day,start,start+duration);
    const reserved=conflict?.local?.id===selectedBooking.id;
    const status=(d,t)=>bookingRestriction(reservations,limit,d,t,t+duration)?.label??clock(t+duration)+' end';
    const serviceSelect=field('Appointment type',select('service',services.map(([n,d],i)=>[i,n+' · '+d+' min']), service));
    const times=set(bookTimes[day].map((n,i)=>choose(clock(n),'time',i,i===time,status(day,n))).join(''),'Available starts');
    const save=action(reserved?'Reserved in preview':conflict?conflict.label:'Reserve in preview','apply','',conflict?'secondary':'primary',conflict?'disabled':'');
    const foot=footer(conflict&&!reserved?conflict.detail:date+' · '+period,save);
    const side=aside('study',services[service][0],duration+' minutes with Mira Sen. Times are shown in Asia/Kolkata.',note(ctx,'clock','Selected opening',date+' · '+period));
    let body;
    if(ctx.v===0)body=split(box(h('Choose a day')+dayStrip(day,'day')+h('Available times')+times+serviceSelect+foot),side);
    if(ctx.v===1) {
      const week='<div class="cx-booking-week">'+bookTimes.map((openings,i)=>
        '<section><header><span>'+weekdays[i]+'</span><b>'+(9+i)+'</b></header>'+
        openings.map((t,j)=>choose(clock(t)+'–'+clock(t+duration),'datetime',i+'|'+j,i===day&&j===time,
        bookingRestriction(reservations,limit,i,t,t+duration)?.label??'')).join('')+'</section>').join('')+'</div>';
      body=box(specimen('rhythm','Office hours this week','Select a free interval. The appointment type sets the length of each session.')+
        serviceSelect+week+foot,'cx-week-sheet');
    }
    if(ctx.v===2)body=box(h('Choose a study session')+'<div class="cx-cards3">'+services.map(([n,d],i)=>'<button class="cx-service '+(i===service?'cx-active':'')+'" type="button" data-cx="service" data-value="'+i+'" aria-pressed="'+(i===service)+'">'+art(['search','study','ballot'][i])+'<strong>'+n+'</strong><b>'+d+' <small>min</small></b><span>'+['One proof or question','A set of linked exercises','An extended preparation block'][i]+'</span></button>').join('')+'</div>'+dayStrip(day,'day')+times+foot);
    if(ctx.v===3)body=split(box(label('Visitor view')+h(services[service][0])+'<div class="cx-host">'+ctx.ui.avatar('MS','berry')+'<div><strong>Mira Sen</strong><small>Topology study group</small></div></div>'+dayStrip(day,'day')+times+foot),'<aside class="cx-aside">'+art('preferences')+h('Page settings')+serviceSelect+field('Daily booking limit',select('dailyLimit',[1,2,3].map(n=>[n,n+' appointment'+(n===1?'':'s')]),limit))+note(ctx,'calendar',reservations.filter(r=>r.day===day).length+' of '+limit+' appointments used',date+' · local page policy')+'</aside>');
    if(ctx.v===4)body=box('<div class="cx-bookslip"><div>'+label('Booking slip')+h(services[service][0])+'<div class="cx-bigtime">'+period+'</div>'+p(date+' · Asia/Kolkata · '+duration+' min')+'</div>'+art('invite')+'</div><div class="cx-inputgrid">'+serviceSelect+field('Day',select('day',weekdays.slice(0,5).map((w,i)=>[i,w+' '+(9+i)+' Nov']),day))+field('Start time',select('time',bookTimes[day].map((t,i)=>[i,clock(t)]),time))+'</div>'+foot);
    const history=reservations.length?box(h('Reservations in this preview')+reservations.map(r=>
      item(services[r.service][0],reservationLabel(r),action('Release','release',r.id,'quiet'))).join(''),'cx-reservation-history'):'';
    return page(ctx,'Booking availability','Office hours','Choose an opening for an example appointment with Mira.',
      (reserved?receipt(ctx,'Example reservation saved',services[service][0]+' · '+date+' · '+period):'')+body+history);
  },(ctx,verb,val)=>{
    const st=ctx.state;
    if(['day','time','service','dailyLimit'].includes(verb))pick(ctx,verb,+val);
    if(verb==='datetime'){const [day,index]=val.split('|').map(Number);st.day=day;pick(ctx,'time',index);}
    if(verb==='apply'){
      const pick=bookingSelection(st),before=st.saved,records=st.reservations??[];
      if(bookingRestriction(records,st.dailyLimit??3,pick.day,pick.start,pick.end))return;
      st.reservations=[...records,pick];st.saved=true;ctx.redraw();
      ctx.notify('Reserved this sample interval locally.',()=>{
        st.reservations=(st.reservations??[]).filter(r=>r.id!==pick.id);
        st.saved=before;ctx.redraw();
      });
    }
    if(verb==='release'){
      const record=(st.reservations??[]).find(r=>r.id===val);if(!record)return;
      st.reservations=st.reservations.filter(r=>r.id!==val);st.saved=false;ctx.redraw();
      ctx.notify('Released the sample reservation.',()=>{
        if(!overlappingReservation(st.reservations,record.day,record.start,record.end))st.reservations=[...st.reservations,record];
        ctx.redraw();
      });
    }
  });

  const zoneCities=[['Kolkata','Asia/Kolkata','IST',88.36,22.57],['London','Europe/London','GMT',-.13,51.51],['New York','America/New_York','EST',-74.01,40.71],['Singapore','Asia/Singapore','SGT',103.82,1.35],['Sydney','Australia/Sydney','AEDT',151.21,-33.87]];
  const zoneChoices=[840,900,960,1020,1080,1140];
  const zoneFormatters=zoneCities.map(([,zone])=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',weekday:'short',year:'numeric',day:'numeric',month:'numeric',timeZoneName:'shortOffset',hourCycle:'h23'}));
  const monthNames=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function zoneLocal(idx,minutes,sourceDate='2026-11-09') {
    const anchor=Date.parse(sourceDate+'T00:00:00Z'),instant=anchor+(minutes-330)*60000;
    const parts=Object.fromEntries(zoneFormatters[idx].formatToParts(instant).map(x=>[x.type,x.value]));
    const hour=Number(parts.hour),dayShift=(Date.UTC(+parts.year,+parts.month-1,+parts.day)-anchor)/86400000;
    return {time:parts.hour+':'+parts.minute,date:+parts.day+' '+monthNames[+parts.month-1],weekday:parts.weekday,year:parts.year,offset:parts.timeZoneName.replace('GMT','UTC'),dayShift,
      period:hour>=8&&hour<18?'Working hours':hour>=18&&hour<22?'Evening':'Early / late',
      tone:hour>=8&&hour<18?'sage':hour>=18&&hour<22?'gold':'mist',minutes:hour*60+Number(parts.minute)};
  }
  function zoneTableCell(local) {
    return '<span class="cx-zone-value">'+local.time+'</span>'+(local.dayShift?'<small class="cx-day-crossing">'+local.date+' · '+(local.dayShift>0?'+':'')+local.dayShift+' day</small>':'');
  }
  function meridianMap(cityIds,active,compact=false) {
    const project=([lon,lat])=>[(22+(lon+180)*1.64).toFixed(1),(18+(78-lat)*1.24).toFixed(1)];
    const land=[
      [[-168,65],[-150,72],[-126,69],[-108,71],[-88,67],[-71,61],[-59,58],[-52,47],[-67,45],[-82,26],[-88,20],[-89,15],[-82,9],[-78,8],[-83,7],[-94,16],[-105,22],[-117,31],[-123,41],[-125,50],[-137,57],[-153,61]],
      [[-81,9],[-72,13],[-60,9],[-50,2],[-35,-6],[-41,-21],[-52,-34],[-64,-41],[-69,-54],[-74,-52],[-76,-35],[-70,-18],[-80,-5]],
      [[-55,59],[-47,61],[-30,72],[-21,76],[-25,82],[-47,82],[-60,74]],
      [[-11,36],[-10,43],[-3,48],[2,51],[8,54],[5,58],[11,64],[17,70],[30,71],[31,66],[27,60],[42,66],[63,70],[91,72],[111,76],[139,72],[164,68],[177,63],[168,55],[151,53],[142,47],[133,43],[129,35],[122,34],[119,24],[110,20],[107,10],[103,5],[101,10],[99,17],[93,21],[88,21],[80,8],[76,10],[71,22],[61,25],[57,21],[49,14],[43,12],[38,23],[31,31],[27,35],[23,38],[18,40],[16,37],[11,42],[4,43],[0,38]],
      [[-18,28],[-11,34],[0,37],[13,33],[24,32],[32,31],[35,22],[42,12],[51,12],[48,4],[41,-6],[35,-15],[32,-26],[25,-34],[18,-35],[13,-25],[11,-13],[8,-4],[1,5],[-8,5],[-16,13]],
      [[112,-22],[119,-16],[130,-12],[137,-15],[143,-12],[147,-18],[153,-28],[151,-37],[140,-38],[130,-32],[119,-35],[113,-30]],
      [[-10,51],[-7,58],[-3,59],[1,53],[-3,50]],[[46,-13],[50,-16],[48,-25],[44,-23]],[[130,32],[137,35],[142,43],[146,44],[141,37],[134,32]],[[95,5],[106,-6],[102,-5]],[[108,-7],[116,-8],[114,-9]],[[109,3],[116,7],[119,3],[116,-4],[110,-2]],[[166,-45],[174,-36],[178,-38],[169,-47]]
    ];
    const continents=land.map(r=>'<path d="M'+r.map(project).map(p=>p.join(' ')).join('L')+'Z"/>').join('');
    const graticule=[-150,-120,-90,-60,-30,0,30,60,90,120,150].map(lon=>'<path d="M'+project([lon,78]).join(' ')+'L'+project([lon,-57]).join(' ')+'"/>').join('')+
      [-45,-20,0,20,45,65].map(lat=>'<path d="M'+project([-180,lat]).join(' ')+'L'+project([180,lat]).join(' ')+'"/>').join('');
    const points=cityIds.map(i=>project(zoneCities[i].slice(3)).map(Number));
    const connections=points.slice(1).map(([x,y],i)=>{const [px,py]=points[i];return '<path d="M'+px+' '+py+'Q'+((px+x)/2)+' '+Math.max(6,Math.min(y,py)-27)+' '+x+' '+y+'"/>';}).join('');
    const pins=points.map(([x,y],i)=>'<g data-cx="zoneStop" data-value="'+i+'" class="cx-map-pin'+(i===active?' cx-pin-active':'')+'" transform="translate('+x+' '+y+')"><rect class="cx-map-hit" x="'+(cityIds[i]===3?-14:-62)+'" y="-23" width="77" height="45" rx="8"/>'+
      (i===active?'<circle r="13" class="cx-map-halo"/>':'')+'<circle r="6"/><circle r="2.2" class="cx-map-center"/><text x="'+(cityIds[i]===3?4:-8)+'" y="'+(cityIds[i]===3||cityIds[i]===4?16:-10)+'" text-anchor="'+(cityIds[i]===3?'start':'end')+'">'+zoneCities[cityIds[i]][0]+'</text></g>').join('');
    const focused=points[active],key=cityIds[active];
    const minX=Math.max(0,Math.min(...points.map(p=>p[0]))-82),maxX=Math.min(635,Math.max(...points.map(p=>p[0]))+45);
    const minY=Math.max(0,Math.min(...points.map(p=>p[1]))-40),maxY=Math.min(204,Math.max(...points.map(p=>p[1]))+38);
    const viewBox=compact?[minX,minY,maxX-minX,Math.max(122,maxY-minY)].join(' '):'0 0 635 204';
    return '<svg class="cx-meridian-map" viewBox="'+viewBox+'" role="img" aria-label="Map of '+cityIds.map(i=>zoneCities[i][0]).join(', ')+'. Selected city: '+zoneCities[key][0]+'">'+
      '<rect x="1" y="1" width="633" height="202" rx="11" class="cx-map-ocean"/><g class="cx-map-grid">'+graticule+'</g><g class="cx-map-land">'+continents+'</g>'+
      '<path d="M'+focused[0]+' 9V195" class="cx-map-meridian"/><g class="cx-map-path">'+connections+'</g>'+pins+'</svg>';
  }
  register(32,'time-zones','Time-zone comparison','Compare one study session across three local clocks.',['morgenZones','googleZones'],[
    ['City time cards','Local clock cards','Read a simultaneous local date and time for each city.','Quick to scan across a few cities.'],
    ['Workday overlap','Local-day timeline','Align local working periods and the selected moment on three 24-hour strips.','Clarifies comfort and working hours.'],
    ['Candidate table','Times by city','Compare multiple potential starts in one table.','Good for recurring international study sessions.'],
    ['Time converter','Date-aware source-time editor','Set the source date and time and inspect each city’s civil date and daylight-saving offset.','Useful when a weekly study session crosses a seasonal clock change.'],
    ['Meridian atlas','Interactive city map and local-date inspector','Select a city on the itinerary to inspect its local date, time and relation to the source day.','Reveals date changes across distant time zones.']
  ],ctx=>{
    const idx=ctx.state.slot??2,city=ctx.state.city??2,m=zoneChoices[idx],sourceDate=ctx.state.zoneDate||'2026-11-09';
    const dateHeading=new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(Date.parse(sourceDate+'T00:00:00Z'));
    const selectedCities=[0,1,city],locals=selectedCities.map(i=>zoneLocal(i,m,sourceDate));
    const picker=set(zoneChoices.map((t,i)=>choose(clock(t),'slot',i,idx===i)).join(''),'Kolkata start time');
    const cityPicker=field('Third city', select('city',[[2,'New York'],[3,'Singapore'],[4,'Sydney']],city));
    const side=aside('globe','One instant, three cities','The selected start is anchored to Kolkata on 9 November 2026.',cityPicker);
    const cityCards='<div class="cx-citycards">'+selectedCities.map((i,j)=>'<article class="cx-citycard cx-'+locals[j].tone+'">'+label(zoneCities[i][2])+'<strong>'+zoneCities[i][0]+'</strong><b>'+locals[j].time+'</b><small>'+locals[j].date+'</small>'+badge(locals[j].period,locals[j].tone)+'</article>').join('')+'</div>';
    const save=action(ctx.state.saved?'Draft saved':'Save time in draft','apply','',ctx.state.saved?'secondary':'primary',ctx.state.saved?'disabled':'');
    let body;
    if(ctx.v===0)body=split(box(h('Local clocks')+cityCards+h('Kolkata start time')+picker+footer('Mon 9 November · Asia/Kolkata',save)),side);
    if(ctx.v===1) {
      const rows=selectedCities.map((c,i)=>'<div><div class="cx-ranktitle"><strong>'+zoneCities[c][0]+'</strong>'+
        '<span>'+locals[i].time+' · '+locals[i].date+' · '+zoneCities[c][2]+'</span></div>'+
        '<div class="cx-daylightbar"><i></i><b style="left:'+locals[i].minutes/1440*100+'%"></b></div>'+
        '<div class="cx-clockaxis"><small>00:00</small><small>08:00</small><small>18:00</small><small>24:00</small></div></div>').join('');
      body=box(specimen('globe','Daylight across cities','The green window spans 08:00–18:00 in each city. Berry marks the selected instant.')+
        '<div class="cx-daylight">'+rows+'</div><div class="cx-settingsline"><div>'+label('Kolkata start time')+picker+'</div>'+cityPicker+'</div>'+
        footer(locals.filter(local=>local.period==='Working hours').length+' of 3 cities within working hours · '+clock(m)+' Kolkata',save),'cx-observatory');
    }
    if(ctx.v===2)body=split(box(h('Candidate starts')+table(['Kolkata', 'London',zoneCities[city][0],'Time'],zoneChoices.map((t,i)=>[...selectedCities.map(j=>zoneTableCell(zoneLocal(j,t))),choose('Select','slot',i,idx===i,'','Select '+clock(t)+' in Kolkata')]),'Local times for six Kolkata starts')+footer('Selected '+clock(m)+' in Kolkata',save)),side);
    if(ctx.v===3) {
      const sourceDay=field('Date in Kolkata','<input type="date" name="zoneDate" data-cx-input="zoneDate" value="'+sourceDate+'" required>');
      const localRows=selectedCities.slice(1).map((j,i)=>{const local=locals[i+1];return item(zoneCities[j][0],local.weekday+' '+local.date+' '+local.year+' · '+local.offset,badge(local.time,local.tone));}).join('');
      body=box('<div class="cx-converter"><div>'+label('Source time')+h('Kolkata')+analogFace(m,null,'berry')+sourceDay+field('Kolkata start',select('slot',zoneChoices.map((n,i)=>[i,clock(n)]),idx))+p('Asia/Kolkata · UTC+05:30')+'</div><div>'+label('Same moment')+localRows+cityPicker+'</div></div>'+footer('Local dates and UTC offsets follow the selected date.',save));
    }
    if(ctx.v===4) {
      const stop=ctx.state.zoneStop??2,focus=locals[stop],focusCity=zoneCities[selectedCities[stop]];
      const cityTabs=set(selectedCities.map((c,i)=>choose(zoneCities[c][0],'zoneStop',i,stop===i,zoneCities[c][2])).join(''),'City to inspect');
      const dateNote=focus.dayShift>0?'Next calendar day in '+focusCity[0]:focus.dayShift<0?'Previous calendar day in '+focusCity[0]:'Same calendar day as Kolkata';
      body=box('<div class="cx-atlas-head"><div>'+label('Local date atlas')+h('Follow the meeting across cities')+'</div>'+cityPicker+'</div>'+
        meridianMap(selectedCities,stop,ctx.device==='phone')+cityTabs+'<div class="cx-atlas-detail"><div>'+label(focusCity[0]+' · '+focusCity[2])+
        '<div class="cx-hero-time">'+focus.time+'</div></div><div><strong>'+focus.weekday+' '+focus.date+'</strong><span>'+dateNote+'</span>'+badge(focus.period,focus.tone)+'</div></div>'+
        '<div class="cx-atlas-start">'+label('Kolkata start')+picker+'</div>'+footer('Source day · Monday 9 November',save),'cx-atlas');
    }
    return page(ctx,'Compare time zones',dateHeading,'See when the same study block lands for each participant.',(ctx.state.saved?receipt(ctx,'Meeting time saved locally',selectedCities.map((j,i)=>zoneCities[j][0]+' '+locals[i].time+' '+locals[i].date+' '+locals[i].year).join(' · ')):'')+body);
  },(ctx,verb,val)=>{if(['slot','city'].includes(verb))pick(ctx,verb,+val);if(verb==='zoneDate'){if(/^\d{4}-\d{2}-\d{2}$/.test(val)&&Number.isFinite(Date.parse(val+'T00:00:00Z')))pick(ctx,'zoneDate',val);else{ctx.redraw();ctx.notify('Choose a calendar date to convert.');}}if(verb==='zoneStop'){ctx.state.zoneStop=+val;ctx.redraw();}if(verb==='apply')commit(ctx,'Saved the selected time in a local draft.');});

  const travelModes=[['Walk',28],['Tram',18],['Bicycle',12]],buffers=[0,5,10,15];
  function routeGraphic(mode){return '<svg class="cx-route-map" viewBox="0 0 600 160" role="img" aria-label="Illustrated route from the study studio to South Library"><path fill="#efeadb" d="M0 0h600v160H0z"/><path d="M0 125C110 86 108 51 260 76S425 121 600 55" fill="none" stroke="#c7d9d7" stroke-width="30"/><g fill="#dedfc9" stroke="#b5c4ab" stroke-width="1.25"><path d="M18 16l75-3 23 27-43 32-52-9zM353 11l70 0 26 26-25 24-67-15zM388 114l83-14 31 24-22 31h-76z"/></g><g fill="none" stroke="#fffbf1" stroke-width="10"><path d="M-12 31L612 150M-3 142L531-8M81-4l33 174M181-7l36 180M320-10l16 174M517-5l49 170"/></g><g fill="#ddcbb7" stroke="#b4a893" stroke-width="1.1"><path d="m144 21 26-3 5 21-24 4zM237 29l40-9 4 21-40 8zM363 65l26 7-3 14-25-7zM463 39l39-10 4 18-36 8zM47 92l22 2-3 18-22-2z"/></g><path d="'+['M104 122l76-23 54-31 85 18 67-22 122-21','M104 122l114-31 51-9 63-18 75-8 101-13','M104 122l77-47 88 7 80-28 66 6 93-17'][mode]+'" fill="none" stroke="#a8476d" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" '+(mode===0?'stroke-dasharray="4 7"':'')+'/><g fill="#fff9ed" stroke="#7e3150" stroke-width="3"><circle cx="104" cy="122" r="8"/><circle cx="508" cy="43" r="8"/></g></svg>';}
  register(33,'travel-buffers','Travel and buffers','Choose a route and reserve enough time to reach the library.',['fantasticalTravel','apple'],[
    ['Campus route','Illustrated route and departure','Compare travel modes along a schematic campus route.','Adds spatial context to a simple timing decision.'],
    ['Leave-by strip','Countdown timeline','Read departure, arrival, buffer and seminar in chronological order.','Best when the appointment is fixed.'],
    ['Mode comparison','Transport alternatives','Compare each mode by journey time and leave-by time.','Fast when duration determines transport choice.'],
    ['Schedule insertion','Before and after insertion','Inspect the day before and after travel time is reserved.','Shows how buffers occupy the calendar.'],
    ['Arrival worksheet','Backward planner','Set the buffer and mode, then read the calculated departure.','Makes the calculation explicit.']
  ],ctx=>{
    const st=ctx.state,mode=st.mode??0,buffer=st.buffer??2,[modeName,moving]=travelModes[mode],padding=buffers[buffer],end=1020,arrive=end-padding,start=arrive-moving;
    const modes=rowButtons(travelModes.map(([n,m])=>[n,m+' min']),'mode',mode),bufferInput=field('Arrival buffer',select('buffer',buffers.map((n,i)=>[i,n+' min']),buffer));
    const save=action(st.saved?'Travel reserved':'Add travel to day','apply','',st.saved?'secondary':'primary',st.saved?'disabled':'');
    const foot=footer('Leave '+clock(start)+' · arrive '+clock(arrive),save);
    const side=aside('route','Compactness seminar','Tuesday 10 November · 17:00–17:50 at South Library.',note(ctx,'pin','From the study studio','Illustrated campus route'));
        let body;
    if(ctx.v===0)body=split(box(h('Study studio to South Library')+routeGraphic(mode)+modes+bufferInput+foot),side);
    if(ctx.v===1) {
      const stops=[[clock(start),'Leave the study studio',modeName+' · '+moving+' min'],[clock(arrive),'Reach South Library',padding+' min arrival buffer'],['17:00','Compactness seminar','South Library · 50 min']];
      body=box('<div class="cx-departure"><div>'+label('Tuesday 10 November')+h('Leave by '+clock(start))+
        p('To reach South Library before the 17:00 seminar.')+'</div>'+art('route')+'</div>'+
        '<div class="cx-travelstops">'+stops.map(([t,n,m])=>'<div><time>'+t+'</time><strong>'+n+'</strong><small>'+m+'</small></div>').join('')+'</div>'+
        '<div class="cx-settingsline"><div>'+label('Travel mode')+modes+'</div>'+bufferInput+'</div>'+foot,'cx-timetable');
    }
    if(ctx.v===2)body=split(box(h('Compare routes')+table(['Mode','Travel','Leave by','Route'],travelModes.map(([n,m],i)=>[n,m+' min',clock(arrive-m),choose('Select','mode',i,i===mode)]),'Transport options')+bufferInput+foot),side);
    if(ctx.v===3)body=box('<div class="cx-change-head">'+art('route')+'<div>'+h('Reserve the approach to the library')+p('Travel and buffer time occupy the period before the seminar.')+'</div></div>'+label('Before')+bands('Before reserving travel',[['Personal',[[1020,1070,'berry','Seminar']]]],960,1080,30)+label('After')+bands('After reserving travel',[['Personal',[[start,arrive,'blue',modeName],...(padding?[[arrive,end,'gold','Buffer']]:[]),[end,1070,'berry','Seminar']]]],960,1080,30)+axisLegend([['blue','Travel'],['gold','Buffer'],['berry','Seminar']])+modes+bufferInput+foot);
    if(ctx.v===4) {
      const parts=[['17:00','Seminar starts','At South Library'],['−'+padding+' min','Arrival buffer','Time at the library'],['−'+moving+' min',modeName+' journey','From the study studio'],[clock(start),'Leave by','Tuesday 10 November']];
      body=box(specimen('route','Work backward from arrival','Reserve enough time for the journey and your chosen arrival buffer.')+
        '<div class="cx-backplan">'+parts.map(([v,k,d],i)=>'<div class="'+(i===3?'cx-answer':'')+'"><small>'+k+'</small><b>'+v+'</b><span>'+d+'</span></div>').join('')+'</div>'+
        '<div class="cx-settingsline"><div>'+label('Travel mode')+modes+'</div>'+bufferInput+'</div>'+foot,'cx-worksheet');
    }
    return page(ctx,'Travel and buffers','Tuesday 10 November','Plan the journey from the study studio to the 17:00 seminar.',(st.saved?receipt(ctx,'Travel added to the preview',modeName+' '+clock(start)+'–'+clock(arrive)+(padding?' · '+padding+' min buffer '+clock(arrive)+'–'+clock(end):' · Arrive at seminar start')):'')+body);
  },(ctx,verb,val)=>{if(['mode','buffer'].includes(verb))pick(ctx,verb,+val);if(verb==='apply')commit(ctx,'Reserved travel and buffer time locally.');});
  const sourceCalendars=[['Study','Real Analysis and Topology','berry'],['Personal','Appointments and busy time','gold'],['Study group','Shared seminars and meetings','sage']];
  const permissions=[['Only me','Private'],['Free / busy','Busy times'],['View details','Block details']];
  register(34,'sources-sharing','Calendar sources and sharing','Choose visible calendars and preview what a study partner can see.',['notionBlocking','sharing'],[
    ['Source directory','Named calendar list','Toggle individual calendars and inspect the access policy.','Suitable for fine-grained visibility.'],
    ['Overlay preview','Live schedule overlay','Show or hide event layers over a common time ruler.','Makes the consequences of a visibility filter clear.'],
    ['Permission matrix','Calendar-by-role table','Compare sharing policies across all source calendars.','Emphasizes access review over scheduling.'],
    ['Partner preview','Viewer perspective','See what detail a study partner receives under the selected role.','Useful for checking privacy before sharing.'],
    ['Visibility presets','Saved source combinations','Compare study-only, personal and combined calendar views.','Fast when switching roles repeatedly.']
  ],ctx=>{
    const st=ctx.state,visible=st.visible??[true,true,true],selected=st.source??0,roles=st.roles??[2,0,1],role=roles[selected],activeCount=visible.filter(Boolean).length;
    const toggles=set(sourceCalendars.map(([n,_,tone],i)=>choose(n,'toggle',i,visible[i],visible[i]?'Shown':'Hidden')).join(''),'Visible calendars');
    const selectSource=field('Calendar',select('source',sourceCalendars.map(([n],i)=>[i,n]),selected));
    const roleSelect=field('Mira’s access',select('role',permissions.map(([r],i)=>[i,r]),role));
    const detail=role===2?['Solve analysis problems','Other commitment','Compactness seminar'][selected]:role===1?'Busy':'Hidden from Mira';
    const sampleTimes=['15:00–15:50','15:00–16:00','17:00–17:50'],samples=['Solve analysis problems','Other commitment','Compactness seminar'];
    const side=aside('privacy','Sharing preview','Mira Sen is the example viewer. Access changes are local to this review.',selectSource+roleSelect);
    const foot=footer(activeCount+' of 3 calendars shown',action(st.saved?'Settings saved':'Save local settings','apply','',st.saved?'secondary':'primary',st.saved?'disabled':''));
    let body;
    if(ctx.v===0)body=split(box(h('Your sources')+sourceCalendars.map(([n,d,t],i)=>item(n,d,choose(visible[i]?'Shown':'Hidden','toggle',i,visible[i]),'cx-line-'+t)).join('')+h('Sharing policy')+item(sourceCalendars[selected][0],permissions[role][0],badge(permissions[role][1],'blue'))+foot),side);
    if(ctx.v===1) {
      const schedule=sourceCalendars.map(([source,_,tone],i)=>[source+' · '+(i?'Tue 10':'Mon 9'),
        visible[i]?[[[900,900,1020][i],[950,960,1070][i],tone,samples[i]]]:[]]);
      body=box(specimen('overlays','Layer your study calendars','Toggle source layers to inspect Monday and Tuesday commitments on a common hour scale.')+
        toggles+bands('Source layers on 9 and 10 November',schedule,840,1080,60)+
        axisLegend(sourceCalendars.filter((_,i)=>visible[i]).map(([n,_,t])=>[t,n]))+
        '<div class="cx-inputgrid">'+selectSource+roleSelect+'</div>'+foot,'cx-overlay-sheet');
    }
    if(ctx.v===2)body=split(box(h('Mira’s access by calendar')+table(['Calendar','Only me','Free / busy','View details'],sourceCalendars.map(([n],i)=>[n,...permissions.map((r,j)=>choose(roles[i]===j?'Selected':'Set access','setrole',i+'|'+j,roles[i]===j,'',n+', Mira’s access: '+r[0]))]),'Calendar sharing policies')+foot),aside('sharing','Access levels','Free / busy shares occupied times. View details also shares block titles.'));
    if(ctx.v===3) {
      const date=selected?'Tue 10 Nov':'Mon 9 Nov';
      const shown=visible[selected];
      const views=[['Your calendar',shown?samples[selected]:'Hidden in your view',shown?sampleTimes[selected]+' · '+date:'Source visibility is off',shown?'Visible to you':'Hidden from you'],
        ['Mira’s calendar',detail,role?sampleTimes[selected]+' · '+date:'Private calendar',permissions[role][1]]];
      body=box('<div class="cx-sharing-head"><div>'+label('Access preview')+h(sourceCalendars[selected][0])+
        p('Compare your view with the information visible to Mira Sen.')+'</div>'+selectSource+'</div>'+
        '<div class="cx-permission-panes">'+views.map(([k,t,m,status],i)=>'<article>'+label(k)+
          '<div class="cx-share-sample">'+(i&&role===0?icon(ctx,'shield'):icon(ctx,'calendar'))+
          '<div><strong>'+escape(t)+'</strong><small>'+escape(m)+'</small></div></div>'+badge(status,i?'gold':'sage')+'</article>').join('')+'</div>'+
        item('Show '+sourceCalendars[selected][0]+' in my calendar','Your display preference is independent of Mira’s access.',choose(shown?'Shown':'Hidden','toggle',selected,shown))+
        '<div class="cx-role-strip">'+art('privacy')+'<div>'+h('Mira’s access')+
        set(permissions.map(([r],i)=>choose(r,'role',i,i===role)).join(''))+'</div></div>'+foot,'cx-role-page');
    }
    if(ctx.v===4) {
      const presets=[['Study only',[true,false,false]],['Study and group',[true,false,true]],['All calendars',[true,true,true]]];
      const samplesView=presets.map(([n,mask],i)=>{
        const picked=mask.every((v,k)=>v===visible[k]);
        return '<button type="button" class="cx-view-option '+(picked?'cx-active':'')+'" data-cx="preset" data-value="'+i+'" aria-pressed="'+picked+'">'+
          '<div class="cx-miniagenda">'+sourceCalendars.map(([nm,_,tone],k)=>'<i class="cx-'+(mask[k]?tone:'mist')+'"><span>'+nm+'</span></i>').join('')+'</div>'+
          '<strong>'+n+'</strong><small>'+mask.filter(Boolean).length+' sources</small></button>';
      }).join('');
      body=box(specimen('filing','Saved calendar views','Select a collection or adjust its individual source calendars.')+
        '<div class="cx-views">'+samplesView+'</div>'+toggles+foot,'cx-collection-sheet');
    }
    return page(ctx,'Sources and sharing','Calendar collection','Control your own calendar view and inspect a partner’s access.',(st.saved?receipt(ctx,'Settings saved in preview',activeCount+' sources visible · access preferences retained'):'')+body);
  },(ctx,verb,val)=>{const s=ctx.state;if(verb==='source'){s.source=+val;ctx.redraw();}if(verb==='toggle'){const a=[...(s.visible??[true,true,true])];a[+val]=!a[+val];pick(ctx,'visible',a);}if(verb==='preset')pick(ctx,'visible',[[true,false,false],[true,false,true],[true,true,true]][+val]);if(verb==='role'||verb==='setrole'){const [i,r]=verb==='role'?[s.source??0,+val]:val.split('|').map(Number);const a=[...(s.roles??[2,0,1])];a[i]=r;pick(ctx,'roles',a);}if(verb==='apply')commit(ctx,'Saved local visibility and sharing preferences.');});

  const syncRows=[['Start','15:15','15:30'],['End','16:00','16:15'],['Location','Study studio','South Library']];
  register(35,'sync-recovery','Sync recovery','Resolve differences between a local study block and its calendar copy.',['googleSync','appleSync'],[
    ['Recovery queue','Status-based queue','Open the one conflicting item and choose the version to keep.','Gives a compact overview of multiple updates.'],
    ['Field comparison','Local and calendar diff','Inspect the three fields and pick the desired value per field.','Precise for partial merges.'],
    ['Change journal','Timestamped audit trail','Read the order of changes before resolving the two copies.','Explains how the conflict arose.'],
    ['Calendar context','Time block comparison','Compare both versions as timed blocks against one ruler.','Shows the scheduling consequences quickly.'],
    ['Merge worksheet','Focused field review and live calendar preview','Inspect one changed field at a time and see the resulting meeting interval against the Tuesday schedule.','Helpful when edits from both copies matter.']
  ],ctx=>{
    const s=ctx.state,choices=s.fields??[0,0,0],vals=syncRows.map((r,i)=>r[choices[i]+1]),valid=vals[1]>vals[0];
    const buttons=set(['Use local copy','Use calendar copy'].map((t,i)=>choose(t,'copy',i,choices.every(n=>n===i))).join(''));
    const save=action(s.saved?'Recovery saved':'Keep merged draft','apply','',s.saved?'secondary':'primary',!valid||s.saved?'disabled':'');
    const foot=footer(valid?'Result · '+vals[0]+'–'+vals[1]+' · '+vals[2]:'End time must follow start time.',save);
    const side=aside('recovery','Local recovery preview','Review the saved copies of Project meeting. Your selection stays in this deck.',note(ctx,'refresh',s.saved?'Resolved locally':'1 conflict to review','Personal · Tue 10 Nov'));
    let body;
    if(ctx.v===0) {
      const queue=s.queueItem??0,records=[['Project meeting','Personal · Tue 10 Nov',s.saved?'Resolved':'Needs review'],['Solve analysis problems','Real Analysis · Mon 9 Nov','In sync'],['Review continuity proofs','Real Analysis · Sun 8 Nov','In sync']];
      const list=records.map(([name,desc,status],i)=>'<button type="button" data-cx="queueItem" data-value="'+i+'" class="cx-queuerow '+(i===queue?'cx-active':'')+'" aria-pressed="'+(queue===i)+'">'+
        '<span><strong>'+name+'</strong><small>'+desc+'</small></span>'+badge(status,i===0&&!s.saved?'gold':'sage')+'</button>').join('');
      const briefs='<div class="cx-merge-alternatives">'+[0,1].map(i=>choose(i?'Calendar copy':'Local copy','copy',i,choices.every(n=>n===i),syncRows[0][i+1]+'–'+syncRows[1][i+1]+' · '+syncRows[2][i+1])).join('')+'</div>';
      const current=queue===0?'<div>'+label('Choose the version to keep')+h('Project meeting')+'</div>'+briefs+foot:
        '<div>'+label('Synchronized block')+h(records[queue][0])+'</div>'+item('Local and calendar copies match',queue===1?'Mon 9 Nov · 15:00–15:50':'Sun 8 Nov · 09:00–09:25',badge('In sync','sage'))+
        footer('Both copies already match.',action(s.saved?'Review merged event':'Review conflict','queueItem',0));
      body=box(specimen('recovery','Synchronization queue','Select an event to inspect the local and calendar copies.')+'<div class="cx-queue-layout"><div class="cx-queue-list">'+list+'</div><div class="cx-queue-detail">'+current+'</div></div>','cx-recovery-queue');
    }
    if(ctx.v===1)body=split(box(h('Compare copies')+table(['Field','Local copy','Calendar copy'],syncRows.map(([k,m,t],i)=>[k,choose(m,'field',i+'|0',choices[i]===0),choose(t,'field',i+'|1',choices[i]===1)]),'Conflicting fields')+foot),side);
    if(ctx.v===2) {
      const changes=[['13:20','Calendar copy downloaded','15:15–16:00'],['14:06','Local edit while offline','Moved to the study studio'],
        ['14:12','Calendar copy updated','15:30–16:15 at South Library'],['14:15','Connection restored','Two copies need review']];
      const journal=changes.map(([t,n,d])=>'<div><time>'+t+'</time><strong>'+n+'</strong><small>'+d+'</small></div>').join('');
      body=box(specimen('archive','Tuesday’s change journal','Project meeting was edited locally and on its calendar before the connection returned.')+
        '<div class="cx-auditsteps">'+journal+'</div>'+h('Choose the starting copy')+buttons+foot,'cx-audit');
    }
    if(ctx.v===3)body=split(box(h('Project meeting · Tue 10 Nov')+bands('Meeting copy preview',[['Local copy',[[915,960,'berry','Study studio']]],['Calendar',[[930,975,'blue','South Library']]]],900,990,30)+axisLegend([['berry','Local copy'],['blue','Calendar copy']])+buttons+foot),side);
    if(ctx.v===4) {
      const index=s.mergeStep??0,[name,local,remote]=syncRows[index];
      const stages=set(syncRows.map(([n],i)=>choose(n,'mergeStep',i,index===i,choices[i]?'Calendar copy':'Local copy')).join(''),'Field under review');
      const alternatives='<div class="cx-merge-alternatives">'+[local,remote].map((v,i)=>choose(v,'field',index+'|'+i,choices[index]===i,i?'Calendar copy':'Local copy')).join('')+'</div>';
      const chosen='<div class="cx-merged-summary"><div>'+label('Merged event')+h('Project meeting')+p('Tuesday 10 November · '+vals[2])+'</div><time>'+vals[0]+'–'+vals[1]+'</time></div>';
      body=box('<div class="cx-workhead">'+art('recovery')+'<div>'+label('Merge fields')+h('Build a merged draft')+p('Choose a field to compare. Each selection updates the calendar preview.')+'</div></div>'+
        stages+'<div class="cx-merge-review">'+label('Review '+name.toLowerCase())+alternatives+'</div>'+chosen+
        bands('Merged event on Tuesday afternoon',[['Other commitment',[[900,960,'gold','Busy']]],['Merged meeting',[[toMinutes(vals[0]),toMinutes(vals[1]),'berry','Meeting']]]],900,990,30)+foot,'cx-merge-sheet');
    }
    return page(ctx,'Recover a calendar change','Personal calendar','Project meeting changed in two places while your calendar was offline.',(s.saved?receipt(ctx,'Merged draft saved',vals[0]+'–'+vals[1]+' · '+vals[2]+' · local preview'):'')+body);
  },(ctx,verb,val)=>{if(verb==='queueItem'||verb==='mergeStep'){ctx.state[verb]=+val;ctx.redraw();}if(verb==='copy')pick(ctx,'fields',[+val,+val,+val]);if(verb==='field'){const [i,v]=val.split('|').map(Number),a=[...(ctx.state.fields??[0,0,0])];a[i]=v;pick(ctx,'fields',a);}if(verb==='apply')commit(ctx,'Saved the merged event in this preview.');});

  // The dated study schedule follows the core calendar week. The seminar and office hours are local collaboration examples.
  const searchData=[
    ["b","Review continuity proofs","Real Analysis",8,"09:00–09:25","Logged"],
    ["warmup","Review continuity proofs","Real Analysis",9,"08:50–09:15","Logged"],
    ["seminar","Topology seminar","Topology",9,"10:00–11:00","Study"],
    ["lunch","Lunch break","Personal",9,"12:00–12:45","Busy"],
    ["a","Solve analysis problems","Real Analysis",9,"15:00–15:50","Study"],
    ["recall","Recall key definitions","Topology",9,"17:00–17:25","Study"],
    ["matrix","Matrix factorization","Linear Algebra",10,"09:35–10:25","Study"],
    ["d","Read topology notes","Topology",10,"11:30–12:10","Study"],
    ["other","Other commitment","Personal",10,"15:00–16:00","Busy"],
    ["g","Project meeting","Personal",10,"15:15–16:00","Busy"],
    ["c","Compactness seminar","Topology",10,"17:00–17:50","Study"],
    ["library","Library study group","Real Analysis",11,"09:15–10:05","Study"],
    ["e","Work on eigenvectors","Linear Algebra",11,"13:00–13:50","Study"],
    ["walk","Walk with Mira","Personal",11,"16:00–16:30","Busy"],
    ["problem","Prove continuity","Real Analysis",12,"09:30–10:20","Study"],
    ["office","Office hours","Topology",12,"14:10–14:55","Study"],
    ["draft","Draft proof outline","Real Analysis",12,"17:00–17:30","Study"],
    ["h","Sketch a proof","Topology",13,"09:45–10:35","Study"],
    ["f","Analysis office hours","Real Analysis",13,"11:00–11:50","Study"],
    ["set","Problem set review","Linear Algebra",13,"13:30–14:20","Study"],
    ["coffee","Coffee with Nia","Personal",14,"11:00–11:40","Busy"],
    ["review","Weekly recall","Real Analysis",15,"16:00–16:25","Study"]
  ];
  const toMinutes=time=>{const [hour,minute]=time.split(':').map(Number);return hour*60+minute;};
  const occupiedBlocks=searchData.map(([,title,path,day,range])=>{const [start,end]=range.split('–').map(toMinutes);return {title,path,day,start,end};});
  const conflictingBlocks=(day,start,end)=>occupiedBlocks.filter(record=>record.day===day&&record.start<end&&start<record.end);
  function calendarQuery(raw) {
    const text=raw.trim().toLowerCase();
    const months='jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?';
    const numbered='([0-3]?\\d)(?:st|nd|rd|th)?';
    const year='(?:,?\\s+(\\d{4}))?';
    const dayFirst=new RegExp('\\b'+numbered+'\\s+('+months+')'+year+'\\b');
    const monthFirst=new RegExp('\\b('+months+')\\s+'+numbered+year+'\\b');
    const iso=/\b(\d{4})-(\d{2})-(\d{2})\b/.exec(text),a=dayFirst.exec(text),b=monthFirst.exec(text);
    let date=null,rest=text;
    if(iso){date={year:+iso[1],month:+iso[2],day:+iso[3]};rest=text.replace(iso[0],' ');}
    else if(a||b){const hit=a||b,m=a?a[2]:b[1];date={year:+(hit[3]||2026),month:monthNames.findIndex(name=>name.toLowerCase()===m.slice(0,3))+1,day:+(a?a[1]:b[2])};rest=text.replace(hit[0],' ');}
    else if(/^\d{1,2}$/.test(text)){date={year:2026,month:11,day:+text};rest='';}
    return {date,tokens:rest.trim().split(/\s+/).filter(Boolean)};
  }
  register(36,'calendar-search','Calendar search','Retrieve a study block by title, path, date or kind.',['fantasticalSearch','picker'],[
    ['Date results','Date ledger with event details','Search titles, dates and paths. Choose a dated match to open its event details.','Efficient for a known phrase.'],
    ['Faceted results','Filter and result table','Limit results by calendar path or item kind.','Useful with larger search results.'],
    ['Date strip','Match-count date strip and block inspector','Compare the number of results on each date, then select a day and open a matching study block.','Helps when a date is more memorable than a title.'],
    ['Path index','Path-grouped matches','Browse matching items grouped by study path.','Keeps academic context visible.'],
    ['Search inspector','Indexed event dossier','Step between matching dates to inspect one event’s time, path and kind in detail.','Best when similar titles need disambiguation.']
  ],ctx=>{
    const st=ctx.state,q=st.query??'Real Analysis',path=st.path??'All paths',kind=st.kind??'All kinds',day=st.day??'All dates';
    const {date:exactDate,tokens}=calendarQuery(q);
    const searchable=r=>[...r.slice(1),r[3]+' Nov',r[3]+' November 2026',
      new Intl.DateTimeFormat('en-GB',{weekday:'long',timeZone:'UTC'}).format(Date.UTC(2026,10,r[3]))].join(' ').toLowerCase();
    const matches=searchData.filter(r=>(!exactDate||(exactDate.year===2026&&exactDate.month===11&&exactDate.day===r[3]))&&tokens.every(token=>searchable(r).includes(token))&&(path==='All paths'||r[2]===path)&&(kind==='All kinds'||r[5]===kind));
    const results=matches.filter(r=>day==='All dates'||String(r[3])===String(day));
    const current=results.find(r=>r[0]===(st.selected??'a'))??results[0];
    const currentIndex=results.indexOf(current);
    const paths=['All paths','Real Analysis','Topology','Linear Algebra','Personal'],kinds=['All kinds','Study','Busy','Logged'];
    const searchForm='<form class="cx-search-form" data-cx-form="search"><label class="lc-sr" for="cx-cal-q">Search calendar</label>'+icon(ctx,'search')+'<input id="cx-cal-q" name="query" type="search" value="'+escape(q)+'" placeholder="Search blocks, dates or paths"><button type="submit" class="lc-button is-primary">Search</button></form>';
    const countText=results.length+' '+(results.length===1?'match':'matches');
    const resultRows=results.map(r=>'<button class="cx-result '+(current?.[0]===r[0]?'cx-current':'')+'" type="button" data-cx="result" data-value="'+r[0]+'"><time>'+r[3]+' Nov</time><span><strong>'+r[1]+'</strong><small>'+r[4]+' · '+r[2]+'</small></span>'+badge(r[5],r[5]==='Busy'?'gold':'sage')+'</button>').join('');
    const pathsInput=field('Study path',select('path',paths.map(t=>[t,t]),path));
    const kindsInput=field('Kind',select('kind',kinds.map(t=>[t,t]),kind));
    const none=box(h('No matching blocks')+p('Try another word or clear the filters to see the full schedule.')+action('Clear filters','clear'));
    let body;
    if(ctx.v===0) {
      const dates=[...new Set(results.map(r=>r[3]))];
      const groups=dates.map(date=>'<section class="cx-dategroup"><header><strong>'+date+'</strong><small>Nov</small></header><div>'+
        results.filter(r=>r[3]===date).map(r=>'<button type="button" class="cx-date-result" data-cx="details" data-value="'+r[0]+'">'+
        '<time>'+r[4]+'</time><span><strong>'+r[1]+'</strong><small>'+r[2]+' · '+r[5]+'</small></span>'+icon(ctx,'right')+'</button>').join('')+'</div></section>').join('');
      body=box(searchForm+'<div class="cx-searchheading">'+h('Calendar matches')+'<div class="cx-search-count">'+art('filing')+badge(countText,'sage')+'</div>'+'</div>'+
        (results.length?groups:none)+footer('Search includes block titles, dates, paths and kinds.',action('Clear search','clear')),'cx-query-ledger');
    }
    if(ctx.v===1) {
      const comparison=results.length?table(['Block','Date','Path','Kind'],results.map(r=>[choose(r[1],'result',r[0],current?.[0]===r[0]),r[3]+' Nov',r[2],badge(r[5])]),'Filtered calendar results'):none;
      const selectedResult=current?item(current[1],current[3]+' Nov · '+current[4],action('Open details','details',current[0])):'';
      const heading=ctx.device==='phone'?'<div class="cx-facet-count">'+label(countText)+art('search')+'</div>':label(countText);
      const rows=heading+comparison+selectedResult;
      if(ctx.device==='phone')body=box(searchForm+'<div class="cx-phone-facets">'+pathsInput+kindsInput+'</div>'+rows+footer('Filter by study path or calendar record kind.',action('Clear filters','clear')),'cx-facet-table');
      else body=split(box(searchForm+rows),'<aside class="cx-aside">'+art('search')+h('Filter results')+pathsInput+kindsInput+action('Clear filters','clear')+'</aside>');
    }
    if(ctx.v===2) {
      const strip=[8,9,10,11,12,13,14,15].map(n=>{
        const items=matches.filter(r=>r[3]===n),shortDay=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][(n+6)%7];
        return '<button class="cx-matchday '+(String(n)===String(day)?'cx-active':'')+'" type="button" data-cx="day" data-value="'+n+'" aria-pressed="'+(String(n)===String(day))+'" aria-label="'+shortDay+' '+n+' November, '+items.length+' matches">'+
          '<small>'+shortDay+'</small><strong>'+n+'</strong><span>'+items.length+' '+(items.length===1?'match':'matches')+'</span></button>';
      }).join('');
      const summary=current?'<div class="cx-date-result-foot"><div>'+label('Selected block')+h(current[1])+p(current[3]+' November · '+current[4]+' · '+current[2])+'</div>'+action('Open details','details',current[0])+'</div>':'';
      body=box(searchForm+'<div class="cx-searchheading"><div>'+h('Find a date')+p('November 2026 · Asia/Kolkata')+'</div>'+art('filing')+'</div>'+
        '<div class="cx-dateindex">'+strip+'</div><div class="cx-searchheading">'+badge(countText,'sage')+choose('All dates','day','All dates',day==='All dates')+'</div>'+
        (resultRows||none)+summary,'cx-dated-search');
    }
    if(ctx.v===3) {
      const groups=paths.slice(1).filter(v=>results.some(r=>r[2]===v)).map((v,i)=>{
        const group=results.filter(r=>r[2]===v);
        return '<article class="cx-path-folder">'+subjectPlate(v)+'<h3>'+v+'</h3><small>'+group.length+' '+(group.length===1?'match':'matches')+'</small>'+
          group.map(r=>choose(r[1],'result',r[0],current?.[0]===r[0],r[3]+' Nov · '+r[4])).join('')+'</article>';
      }).join('');
      body=box(searchForm+'<div class="cx-searchheading">'+h('Matches by path')+badge(countText,'sage')+'</div>'+
        (results.length?'<div class="cx-folders">'+groups+'</div>':none)+
        (current?item(current[1],current[3]+' Nov · '+current[4]+' · '+current[2],action('View block','details',current[0])):'')+
        footer('Search across all four sample paths.',action('Clear search','clear')),'cx-path-index');
    }
    if(ctx.v===4) {
      const dossier=current?'<div class="cx-searchdossier"><div class="cx-dossier-art">'+art('search')+'</div><div>'+
        label('Match '+(currentIndex+1)+' of '+results.length)+h(current[1])+'<div class="cx-bigtime">'+current[4]+'</div>'+
        p(current[3]+' November 2026 · '+current[2])+'<div>'+badge(current[5],'sage')+'</div></div></div>':none;
      const nav=results.length>1?'<div class="cx-dossier-index">'+results.map((r,i)=>choose(String(i+1),'result',r[0],current?.[0]===r[0],r[3]+' Nov')).join('')+'</div>':'';
      body=box(searchForm+dossier+nav+
        footer(countText,action('Clear search','clear')+(current? action('View block','details',current[0],'primary'):'')),'cx-inspector');
    }
    return page(ctx,'Search your calendar','Calendar search','Find a planned block, a busy commitment or a logged study session.',body);
  },(ctx,verb,val,el)=>{const s=ctx.state;if(verb==='search'){
      s.query=el.elements.query.value;s.selected='';ctx.redraw();
      const resultHeading=ctx.root.querySelector('.cx-searchheading h2,.cx-searchdossier h2,.cx-box>.cx-label,.cx-box>.cx-h2');
      if(resultHeading){resultHeading.tabIndex=-1;resultHeading.focus({preventScroll:true});}
    }if(['path','kind','day'].includes(verb)){s[verb]=val;ctx.redraw();}if(verb==='result'){s.selected=val;ctx.redraw();}
    if(verb==='details'){
      const row=searchData.find(item=>item[0]===val);
      if(row)ctx.modal(row[1],'<div class="cx-page cx-detail-modal">'+art('study')+
        listing([['When',row[3]+' November 2026',row[4]+' · Asia/Kolkata'],['Path',row[2],row[5]+' block']])+'</div>');
    }
    if(verb==='clear'){Object.assign(s,{query:'',path:'All paths',kind:'All kinds',day:'All dates',selected:''});ctx.redraw();}});
  const workProfiles=[['Study week',540,1080],['Early hours',480,960],['Evening study',780,1200]];
  const defaultDays=()=>[true,true,true,true,true,false,false].map(on=>({on,start:540,end:1080}));
  const hourInput=(key,start)=>'<input type="time" data-cx-input="'+key+'" value="'+clock(start)+'" step="900" required>';
  register(37,'working-hours','Working hours and preferences','Set regular study availability and inspect its effect on the week.',['googleBooking','notionScheduling'],[
    ['Weekly timetable','Weekly hour bands','Set each day’s active range and inspect the resulting week.','Directly shows variations across days.'],
    ['Day editor','One-day form','Edit one weekday at a time using explicit start and end inputs.','Comfortable on a phone.'],
    ['Schedule presets','Work-pattern chooser','Apply a study, early or evening schedule and inspect its hours.','Fast when all weekdays share similar hours.'],
    ['Exception preview','Regular hours and one-date override','Select a date and compare its exception with the regular weekday schedule.','Highlights nonstandard schedules.'],
    ['Week digest','Weekly ledger with inline day editing','Review a readable work-hour digest and adjust the selected weekday directly in its own row.','Provides accessible text for the full week.']
  ],ctx=>{
    const s=ctx.state,regular=s.days??defaultDays(),overrides=s.overrides??{},idx=s.day??0;
    const days=ctx.v===3?regular.map((d,i)=>overrides[i]??d):regular;
    const d=days[idx],active=days.filter(x=>x.on),minutes=active.reduce((n,x)=>n+Math.max(0,x.end-x.start),0),valid=days.every(x=>!x.on||x.end>x.start);
    const editor='<div class="cx-hours-editor">'+(ctx.v===4?'':field('Day',select('day',weekdays.map((v,i)=>[i,v]),idx)))+set([choose(d.on?'Available':'Day off','toggle',idx,d.on)])+(d.on?'<div class="cx-inputgrid">'+field('Start time',hourInput('start',d.start))+field('End time',hourInput('end',d.end))+'</div>':'')+'</div>';
    const digest=days.map((o,i)=>'<div class="cx-digestday">'+item(weekdays[i],o.on?clock(o.start)+'–'+clock(o.end):'Unavailable',choose(i===idx?'Editing':'Edit','day',i,i===idx))+(i===idx?editor:'')+'</div>').join('');
    const foot=footer(valid?active.length+' available days · '+Math.floor(minutes/60)+' h '+(minutes%60?minutes%60+' min ':'')+'per week':'End time must follow start time on every available day.',action(s.saved?'Preferences saved':'Save preferences','apply','',s.saved?'secondary':'primary',!valid||s.saved?'disabled':''));
    const side=aside('preferences','Working hours','The availability preview uses Asia/Kolkata and the week beginning 9 November.',note(ctx,'clock',active.length+' days available',Math.floor(minutes/60)+' hours '+minutes%60+' minutes per week'));
    const periodBands=bands('Working hours in Asia/Kolkata',days.map((o,i)=>[weekdays[i],o.on&&o.end>o.start?[[o.start,o.end,'sage',clock(o.start)+'–'+clock(o.end)]]:[]]),0,1440,360);
    let body;
    if(ctx.v===0)body=split(box(h('Your regular week')+periodBands+editor+foot),side);
    if(ctx.v===1)body=split(box(h('Choose a weekday')+dayStrip(idx,'day',7)+h(weekdays[idx]+' availability')+editor+foot),side);
    if(ctx.v===2) {
      const tiles=workProfiles.map(([name,a,b],i)=>{
        const on=days.slice(0,5).every(x=>x.on&&x.start===a&&x.end===b)&&days.slice(5).every(x=>!x.on);
        return '<button type="button" data-cx="profile" data-value="'+i+'" class="cx-profile '+(on?'cx-active':'')+'" aria-pressed="'+on+'">'+
          '<strong>'+name+'</strong><span>'+clock(a)+'–'+clock(b)+'</span><div class="cx-profileweek">'+
          range(7,j=>'<i class="'+(j<5?'cx-on':'')+'">'+weekdays[j][0]+'</i>')+'</div></button>';
      }).join('');
      body=box(specimen('rhythm','Working patterns','Apply one weekly rhythm, then inspect its active days and opening hours.')+
        '<div class="cx-profiles">'+tiles+'</div>'+foot+periodBands,'cx-profile-sheet');
    }
    if(ctx.v===3) {
      const fixed=regular[idx],normal=fixed.on?clock(fixed.start)+'–'+clock(fixed.end):'Day off';
      const override=d.on?clock(d.start)+'–'+clock(d.end):'Unavailable';
      body=box(specimen('preferences','Adjust one date','Change availability for one date in the week of 9 November. Your recurring hours stay in the regular schedule.')+
        dayStrip(idx,'day',7)+'<div class="cx-override"><div>'+label('Regular '+weekdays[idx])+h(normal)+'</div>'+
        '<div>'+label(weekdays[idx]+' '+(9+idx)+' Nov override')+h(override)+'</div></div>'+editor+
        footer(valid?'One-date override · '+weekdays[idx]+' '+(9+idx)+' November':'The end must follow the start.',
          action(s.saved?'Override saved':'Save date override','apply','',s.saved?'secondary':'primary',!valid||s.saved?'disabled':'')),'cx-exception-sheet');
    }
    if(ctx.v===4)body=box(specimen('preferences','Weekly availability','Choose a weekday to edit its hours directly in the schedule.')+foot+'<div class="cx-weekdigest">'+digest+'</div>','cx-ledger-hours');
    return page(ctx,'Working hours','Calendar preferences','Set the hours you want to offer for study and shared appointments.',(s.saved?receipt(ctx,ctx.v===3?'Date override saved locally':'Working hours saved locally',ctx.v===3?weekdays[idx]+' '+(9+idx)+' November · Asia/Kolkata':active.length+' available days in Asia/Kolkata'):'')+body);
  },(ctx,verb,val)=>{const s=ctx.state,idx=s.day??0;if(verb==='day'){s.day=+val;ctx.redraw();}if(verb==='profile'){const [,a,b]=workProfiles[+val];pick(ctx,'days',defaultDays().map((d,i)=>({on:i<5,start:a,end:b})));}if(['toggle','start','end'].includes(verb)){const regular=s.days??defaultDays(),overrides=s.overrides??{};
      const target=verb==='toggle'?+val:idx,value={...(ctx.v===3?(overrides[target]??regular[target]):regular[target])};
      if(verb==='toggle')value.on=!value.on;else{if(!val)return;const [h,m]=val.split(':').map(Number);value[verb]=h*60+m;}
      if(ctx.v===3)pick(ctx,'overrides',{...overrides,[target]:value});else pick(ctx,'days',regular.map((d,i)=>i===target?value:d));}if(verb==='apply')commit(ctx,'Saved the working-hours preference locally.');});

  const invites=[['Topology reading circle','Mira Sen','Tue 10 Nov','15:30–16:00','South Library'],['Linear Algebra clinic','Ishan Rao','Thu 12 Nov','10:00–10:50','Study studio'],['Seminar preparation','Mira Sen','Fri 13 Nov','14:00–14:50','Study studio']].map(row=>{
    const [start,end]=row[3].split('–').map(toMinutes),match=conflictingBlocks(Number(row[2].split(' ')[1]),start,end);
    const status=match.length===2?'Overlaps two personal blocks':match.length?'Overlaps '+match[0].title:'No overlapping blocks';
    return [...row,status,match.length?'gold':'sage'];
  });
  const rsvpChoices=['Accept','Maybe','Decline'];
  const initialReplies=['','Accept','Maybe'];
  function replySignature(state,index) {
    const proposal=state.proposals?.[index];
    return proposal?JSON.stringify([proposal.date,proposal.start,proposal.end]):(state.answers??initialReplies)[index];
  }
  function replySaved(state,index) {
    const signature=replySignature(state,index);return Boolean(signature&&state.replyDrafts?.[index]===signature);
  }
  register(38,'invitation-rsvp','Invitation RSVP','Review a study invitation, see its scheduling context and draft a reply.',['googleReplies','fantasticalReplies'],[
    ['Invitation inbox','Selected invitation and replies','Switch invitations while retaining each draft response.','Convenient for triage.'],
    ['Invitation letter','Organizer’s invitation card','Read meeting details together, then choose a response.','Gives context priority over speed.'],
    ['Time check','Conflict ruler with a replacement-time editor','Inspect the proposed interval beside existing commitments, then reply or suggest a conflict-free time.','Essential when commitments overlap.'],
    ['Response board','Reply-state groups','Group the invitations by their current draft response.','Makes outstanding decisions visible.'],
    ['Triage queue','Sequential review','Review one invitation, record a reply and advance.','Designed for a compact or keyboard-driven review.']
  ],ctx=>{
    const s=ctx.state,idx=s.invite??0,r=invites[idx],answers=s.answers??initialReplies,answer=answers[idx];
    const proposed=s.proposals?.[idx],responseLabel=proposed?'Suggested '+proposed.date+' · '+proposed.start+'–'+proposed.end:answer;
    const ready=Boolean(responseLabel);
    const responses=set(rsvpChoices.map(v=>choose(v,'response',v,answer===v)).join(''),'Draft a reply');
    const offer=action(s.saved?'Reply saved':'Save reply draft','apply','',s.saved?'secondary':'primary',!ready||s.saved?'disabled':'');
    const summary=listing([['When',r[2],r[3]+' · Asia/Kolkata'],['Where',r[4],'Study group'],['From',r[1],'Organizer']]);
    const side=aside('invite',r[1]+' invited you',r[0]+' · '+r[2],note(ctx,'calendar',r[3],r[5]));
    const foot=footer(responseLabel?'Draft response · '+responseLabel:'Choose a response for your draft.',offer);
    let body;
    if(ctx.v===0)body=split(box(h('Invitations')+invites.map((v,i)=>'<button type="button" class="cx-result '+(i===idx?'cx-current':'')+'" data-cx="invite" data-value="'+i+'"><time>'+v[2]+'</time><span><strong>'+v[0]+'</strong><small>'+v[1]+' · '+v[3]+'</small></span>'+badge(answers[i]||'Pending',answers[i]?'sage':'gold')+'</button>').join('')+h('Reply to '+r[1])+responses+foot),side);
    if(ctx.v===1)body=box('<div class="cx-letterhead"><div>'+label('Study invitation')+h(r[0])+p('From '+r[1])+'</div>'+art('invite')+'</div>'+summary+note(ctx,'clock',r[5],r[2]+' · '+r[3])+responses+foot);
    if(ctx.v===2)body=split(box(h('Tuesday afternoon')+bands('Invitation and existing commitments',[['Other commitment',[[900,960,'gold','Personal']]],['Project meeting',[[915,960,'blue','Personal']]],['Invitation',[[930,960,'berry','Reading circle']]]],870,990,30)+axisLegend([['gold','Other commitment'],['blue','Project meeting'],['berry','Invitation']])+note(ctx,'clock','30 minutes overlap','15:30–16:00 overlaps both existing blocks.')+responses+
        '<div class="cx-propose">'+(proposed?item('Proposed time',proposed.date+' · '+proposed.start+'–'+proposed.end):'')+
        action(proposed?'Edit proposed time':'Suggest another time','propose')+'</div>'+foot),side);
    if(ctx.v===3) {
      const board=['Pending',...rsvpChoices].map(bucket=>{
        const group=invites.map((v,i)=>[v,i]).filter(([,i])=>(answers[i]||'Pending')===bucket);
        return '<section><h3>'+bucket+' <small>'+group.length+'</small></h3>'+
          (group.length?group.map(([v,i])=>choose(v[0],'invite',i,i===idx,v[2])).join(''):p('No invitations'))+'</section>';
      }).join('');
      body=box(specimen('letter','Study-group replies','Move an invitation between response groups by selecting a draft response.')+
        '<div class="cx-board">'+board+'</div><div class="cx-invite-reply"><div>'+label('Selected invitation')+h(r[0])+p(r[2]+' · '+r[3]+' · '+r[1])+'</div>'+
        responses+'</div>'+foot,'cx-reply-board');
    }
    if(ctx.v===4) {
      const nav=action('Previous','invite',(idx+2)%3)+action('Next','invite',(idx+1)%3);
      body=box('<div class="cx-appointment"><div class="cx-appointment-stub">'+art('invite')+
        label('Invitation '+(idx+1)+' of 3')+h(r[2])+'</div><div class="cx-appointment-main">'+label('From '+r[1])+
        h(r[0])+'<div class="cx-hero-time">'+r[3]+'</div>'+p(r[4]+' · Asia/Kolkata')+
        badge(r[5],r[6])+'</div></div>'+responses+footer(answers.filter(Boolean).length+' of 3 have replies',nav+offer),'cx-triage');
    }
    return page(ctx,'Invitation RSVP','Study group','Inspect the requested time before saving a sample reply.',(s.saved?receipt(ctx,'Reply draft saved',r[0]+' · '+responseLabel+' · local preview'):'')+body);
  },(ctx,verb,val)=>{const s=ctx.state;if(verb==='invite'){s.invite=+val;s.saved=replySaved(s,+val);ctx.redraw();}if(verb==='response'){
      const index=s.invite??0,answers=[...(s.answers??initialReplies)];answers[index]=val;
      if(s.proposals)delete s.proposals[index];s.answers=answers;s.saved=replySaved(s,index);ctx.redraw();
    }
    if(verb==='propose'){
      const index=s.invite??0,existing=s.proposals?.[index];
      const form='<form class="cx-proposal-form"><p class="cx-copy">Suggest a 30-minute replacement for the reading circle. Times are shown in Asia/Kolkata.</p>'+
        field('Available date','<select name="date">'+['Tue 10 Nov','Wed 11 Nov','Thu 12 Nov'].map(d=>'<option'+(d===existing?.date?' selected':'')+'>'+d+'</option>').join('')+'</select>')+
        field('Start time','<input type="time" name="start" value="'+escape(existing?.start||'16:15')+'" min="08:00" max="19:30" required>')+
        '<p class="cx-proposal-error" role="status"></p><button type="submit" class="lc-button is-primary">Use proposed time</button></form>';
      ctx.modal('Suggest another time',form,(dialog,close)=>{
        const editor=dialog.querySelector('form');
        editor.addEventListener('submit',event=>{
          event.preventDefault();const date=editor.elements.date.value,start=editor.elements.start.value;
          const [hr,min]=start.split(':').map(Number),from=hr*60+min,end=from+30;
          const conflicts=conflictingBlocks(Number(date.split(' ')[1]),from,end);
          if(conflicts.length){editor.querySelector('.cx-proposal-error').textContent='That interval overlaps '+conflicts.map(r=>r.title+' ('+clock(r.start)+'–'+clock(r.end)+')').join(' and ')+'.';return;}
          const answers=[...(s.answers??initialReplies)];answers[index]='';s.answers=answers;
          s.proposals={...(s.proposals??{}),[index]:{date,start,end:clock(end)}};s.saved=false;
          close();ctx.redraw();
          const trigger=ctx.root.querySelector('[data-cx="propose"]');trigger?.focus({preventScroll:true});
        });
      });
    }
    if(verb==='apply') {
      const index=s.invite??0,signature=replySignature(s,index);if(!signature)return;
      const previous=s.replyDrafts?.[index],previousSaved=s.saved;
      s.replyDrafts={...(s.replyDrafts??{}),[index]:signature};s.saved=true;ctx.redraw();
      ctx.notify('Saved an invitation reply draft locally.',()=>{
        if(previous===undefined)delete s.replyDrafts[index];else s.replyDrafts[index]=previous;
        s.saved=(s.invite??0)===index?previousSaved:replySaved(s,s.invite);ctx.redraw();
      });
    }});

  const reminderLeads=[0,5,10,15,30,60],channels=['In app','Email preview'];
  function notificationSample(ctx,channel,minute,lead) {
    const message=lead===0?'Your Real Analysis block starts now.':'Your Real Analysis block starts in '+lead+' minutes.';
    if(channel===1)return '<div class="cx-email-sample"><div>'+label('Email preview')+'<time>'+clock(minute)+'</time></div>'+item('From','Lemma Calendar')+item('Subject','Reminder · Solve analysis problems')+'<p>'+message+'</p><strong>Monday 9 November · 15:00–15:50</strong></div>';
    return '<div class="cx-notification">'+icon(ctx,'bell')+'<div>'+label('Lemma Calendar · '+clock(minute))+h('Solve analysis problems')+p(message)+'</div></div>';
  }
  register(39,'calendar-reminders','Reminders','Set a reminder for the 15:00 Real Analysis block and preview when it appears.',['googleAlerts','notionSetup'],[
    ['Reminder timeline','Event-relative notification line','Locate the reminder along a countdown to the study block.','Emphasizes timing.'],
    ['Delivery card','In-app or email notification preview','Inspect the notice as an in-app notification or a local email preview while editing its delivery time.','Helpful for checking the user-facing message.'],
    ['Lead-time presets','Time-offset chooser and alert preview','Compare exact local alert times for every preset and open the resulting notification preview.','Fast for a known lead time.'],
    ['Quiet-hour check','Policy and delivery comparison','Inspect how the chosen time falls inside or outside a quiet period.','Clarifies why an alert may be held.'],
    ['Reminder ledger','Ordered notification list','Manage a primary and optional second alert for the same block.','Useful for two-stage preparation.']
  ],ctx=>{
    const s=ctx.state,lead=s.lead??3,channel=s.channel??0,minute=900-reminderLeads[lead],quiet=s.quiet??false,muted=quiet&&minute>=840&&minute<900,second=s.second??false;
    const leadSelect=field('Notify me',select('lead',reminderLeads.map((m,i)=>[i,m===0?'At start':m+' minutes before']),lead));
    const channelSelect=field('Channel',select('channel',channels.map((c,i)=>[i,c]),channel));
    const controls='<div class="cx-inputgrid">'+leadSelect+channelSelect+'</div>';
    const foot=footer(clock(minute)+' · '+channels[channel],action(s.saved?'Reminder saved':'Save reminder','apply','',s.saved?'secondary':'primary',s.saved?'disabled':''));
    let body;
    if(ctx.v===0) {
      const minutes=reminderLeads[lead],mark=(minute-840)/110*100;
      const chronometer='<div class="cx-alert-timeline"><div class="cx-alert-track">'+
        '<span class="cx-alert-marker" style="left:'+mark+'%"></span><span class="cx-study-interval"></span></div>'+
        '<div class="cx-alert-labels"><time>14:00</time><time>15:00</time><time>15:50</time></div></div>';
      body=box(specimen('reminder','Reminder at '+clock(minute),minutes===0?'Your alert coincides with the start of the Real Analysis block.':
        'Your reminder arrives '+minutes+' minutes before Solve analysis problems.')+chronometer+
        axisLegend([['berry','Scheduled reminder'],['sage','Real Analysis block']])+controls+foot,'cx-reminder-sheet');
    }
    if(ctx.v===1)body=box('<div class="cx-delivery-head">'+art('reminder')+'<div>'+label('Monday 9 November')+h('Delivery preview')+p('Inspect the notice for your chosen reminder channel.')+'</div></div>'+notificationSample(ctx,channel,minute,reminderLeads[lead])+controls+foot,'cx-delivery-sheet');
    if(ctx.v===2)body=split(box(h('When should the reminder appear?')+'<div class="cx-leads">'+reminderLeads.map((m,i)=>choose(m===0?'At start':m+' min before','lead',i,lead===i,clock(900-m))).join('')+'</div>'+channelSelect+foot),aside('reminder','Preview your alert',clock(minute)+' · '+channels[channel]+' · Monday 9 November',action('Open notification preview','previewAlert')));
    if(ctx.v===3) {
      const estimated=muted?'15:00':clock(minute);
      body=box(specimen('reminder','Quiet-hour delivery','Check whether the planned reminder falls during Monday’s 14:00–15:00 quiet period.')+
        item('Quiet hours','Monday 14:00–15:00',choose(quiet?'Enabled':'Off','quiet',0,quiet))+
        '<div class="cx-override"><div>'+label('Scheduled time')+h(clock(minute))+p(reminderLeads[lead]===0?'At the block start':reminderLeads[lead]+' minutes before the study block')+'</div>'+
        '<div>'+label('Expected delivery')+h(estimated)+p(muted?'Held until quiet hours end.':'Delivers at its scheduled time.')+'</div></div>'+
        controls+foot,'cx-quiet-check');
    }
    if(ctx.v===4) {
      const alerts=[];
      if(second)alerts.push(['13:30','Preparation reminder','90 minutes before','sage']);
      alerts.push([clock(minute),'Primary reminder',channels[channel],'berry'],['15:00','Solve analysis problems','Real Analysis block','blue']);
      const agenda='<div class="cx-alert-ledger">'+alerts.map(([time,name,m,t])=>'<article><time>'+time+'</time><strong>'+name+'</strong>'+
        badge(m,t)+'</article>').join('')+'</div>';
      body=box(specimen('rhythm','Alerts for this block','Plan a preparation alert and a final reminder for the same study session.')+
        agenda+item('Preparation reminder','90 minutes before the block',choose(second?'Remove':'Add','second',0,second))+controls+foot,'cx-reminder-ledger');
    }
    return page(ctx,'Block reminders','Monday 9 November','Choose a local reminder for Solve analysis problems.',(s.saved?receipt(ctx,'Reminder saved locally',(muted?'15:00 after quiet hours':clock(minute))+' · '+channels[channel]):'')+body);
  },(ctx,verb,val)=>{if(verb==='previewAlert'){const lead=reminderLeads[ctx.state.lead??3],channel=ctx.state.channel??0;ctx.modal('Notification preview','<div class="cx-page cx-alert-sample">'+notificationSample(ctx,channel,900-lead,lead)+'</div>');}if(['lead','channel'].includes(verb))pick(ctx,verb,+val);if(verb==='quiet'||verb==='second')pick(ctx,verb,!ctx.state[verb]);if(verb==='apply')commit(ctx,'Saved the reminder configuration in this preview.');});

  const blankStates=[
    ['Your first study block','Start with a short block for one task.','Add sample block','first','study'],
    ['All sources are hidden','Choose the calendars you want in your schedule.','Show selected calendars','filters','privacy'],
    ['An opening on Wednesday','Choose a free 50-minute study interval between Wednesday’s commitments.','Reserve selected time','gap','availability'],
    ['Set up your study week','Choose the days you want to protect before creating a block.','Create sample schedule','start','preferences'],
    ['Bring in a first calendar','Preview three sample study records before adding them to your calendar.','Add selected records','import','import']
  ];
  register(40,'empty-calendar','First-use and empty calendar','Recover from a blank view by creating, showing, scheduling or importing relevant blocks.',['notionSetup','apple','ical'],[
    ['First block','Editable first-block form','Enter a block title, choose its duration and place it on the empty calendar.','Good for a newly empty calendar.'],
    ['Filtered calendar','Hidden-source recovery','Recover existing records by selecting previously hidden sources.','Explains an apparently empty calendar.'],
    ['Free afternoon','Open-interval picker with nearby commitments','Read the available Wednesday gaps beside existing study and personal events and reserve a new 50-minute interval.','Turns unallocated time into a scheduling decision.'],
    ['First-week setup','Day and template selection','Select study days and fill the first week with sample blocks.','Useful when a routine is the goal.'],
    ['Import preview','Selectable sample records','Review sample events and add only the desired rows.','Supports a calendar with existing external records.']
  ],ctx=>{
    const s=ctx.state,[title,desc,cta,form,artName]=blankStates[ctx.v],idx=s.slot??0,selected=s.selected??(ctx.v===1?[true,true,true]:ctx.v===3?[true,false,true,false,true]:[true,true,true]),start=[840,900,990][idx],rec=ctx.v===4?['a','d','e'].map(id=>searchData.find(row=>row[0]===id)):[],checked=selected.filter(Boolean).length;
    const titleValue=s.firstTitle??'Solve analysis problems',firstMinutes=s.firstMinutes??50;
    const primary=action(s.saved?'Added to preview':cta,'apply','','primary',s.saved||
      (ctx.v===0&&!titleValue.trim())||([1,3,4].includes(ctx.v)&&!checked)?'disabled':'');
    let body,details=[];
    if(ctx.v===0) {
      const interval='15:00–'+clock(900+firstMinutes);
      details=[[interval,titleValue.trim(),'Monday 9 Nov · Real Analysis']];
      const blockName=field('Block title','<input type="text" name="firstTitle" data-cx-input="firstTitle" maxlength="100" value="'+escape(titleValue)+'" required>');
      const duration=field('Duration',select('firstMinutes',[25,50,90,120].map(n=>[n,n+' minutes']),firstMinutes));
      body=box('<div class="cx-firstuse">'+art(artName)+'<div>'+h(title)+p(desc)+
        '<div class="cx-firstfields">'+blockName+duration+'</div>'+item('Monday 9 November',interval+' · Real Analysis')+primary+'</div></div>');
    }
    if(ctx.v===1){details=sourceCalendars.flatMap((r,i)=>selected[i]?[[['15:00','15:00','17:00'][i],['Solve analysis problems','Other commitment','Compactness seminar'][i],r[0]+' · '+(i?'Tue 10 Nov':'Mon 9 Nov')]]:[]);body=split(box(h(title)+p(desc)+sourceCalendars.map(([n,d],i)=>item(n,d,choose(selected[i]?'Selected':'Select','check',i,selected[i]))).join('')+footer(checked+' calendars selected',primary)),aside(artName,'Visibility filter','The source calendars still contain events. Select one or more to repopulate this view.'));}
    if(ctx.v===2) {
      details=[[clock(start)+'–'+clock(start+50),'Topology reading','Wednesday 11 Nov · 50 min']];
      const nearby=occupiedBlocks.filter(r=>r.day===11&&r.end>750&&r.start<1080);
      const line=bands('Wednesday afternoon openings',[['Scheduled',nearby.map(r=>[r.start,r.end,r.path==='Personal'?'gold':'blue',r.title])],['Open time',[[830,960,'sage','Free'],[990,1080,'sage','Free']]],['New block',[[start,start+50,'berry','Topology']]]],780,1080,60);
      const context=nearby.map(r=>item(r.title,clock(r.start)+'–'+clock(r.end)+' · '+r.path,badge(r.path==='Personal'?'Personal':'Study',r.path==='Personal'?'gold':'blue'))).join('');
      body=box(specimen('availability',title,desc)+line+rowButtons([['14:00','14:50 end'],['15:00','15:50 end'],['16:30','17:20 end']],'slot',idx)+
        footer('Topology reading · '+clock(start)+'–'+clock(start+50),primary)+'<div class="cx-nearby"><div>'+label('Also on 11 November')+'</div>'+context+'</div>','cx-open-afternoon');
    }
    if(ctx.v===3) {
      details=selected.flatMap((v,i)=>v?[[weekdays[i]+' '+(9+i)+' Nov','Study practice','09:00–09:25 · Topology']]:[]);
      const days='<div class="cx-firstweek">'+weekdays.slice(0,5).map((n,i)=>
        '<button class="'+(selected[i]?'cx-active':'')+'" type="button" data-cx="check" data-value="'+i+'" aria-pressed="'+selected[i]+'">'+
        '<span>'+n+'</span><b>'+(9+i)+'</b><small>'+(selected[i]?'09:00 block':'Day off')+'</small></button>').join('')+'</div>';
      body=box(specimen('rhythm','Build your first study week','Select dates for 25 minutes of Topology practice at 09:00.')+
        days+footer(checked+' study days selected',primary),'cx-firstweek-sheet');
    }
    if(ctx.v===4) {
      details=rec.flatMap((r,i)=>selected[i]?[[r[3]+' Nov',r[1],r[4]+' · '+r[2]]]:[]);
      body=box('<div class="cx-import-head">'+art('import')+'<div>'+label('Sample calendar file')+h('Study schedule.ics')+
        p('Preview three prepared records and select the ones to include.')+'</div></div>'+
        table(['Study record','Date','Time','Include'],rec.map((r,i)=>[r[1],r[3]+' Nov',r[4],
          choose(selected[i]?'Included':'Skipped','check',i,selected[i])]),'Calendar import preview')+
        footer(checked+' of 3 records selected',primary),'cx-import-sheet');
    }
    if(s.saved)body=split(box(h('Your calendar')+listing(details)+footer(details.length+' '+(details.length===1?'entry':'entries')+' in preview',action('Review setup','reset'))),aside(artName,ctx.v===1?'Sources visible':'Calendar updated','Your selected calendar entries are ready for review.'));
    return page(ctx,ctx.v===1?'Restore your calendar view':'An open calendar','Calendar setup',ctx.v===1?'Bring hidden calendars back into view.':'Choose what belongs on your schedule.',body);
  },(ctx,verb,val)=>{const s=ctx.state;
    if(verb==='firstTitle'){
      s.firstTitle=val;const submit=ctx.root.querySelector('[data-cx="apply"]');if(submit)submit.disabled=!val.trim();return;
    }
    if(verb==='firstMinutes')pick(ctx,'firstMinutes',+val);
    if(verb==='check'){const a=[...(s.selected??(ctx.v===3?[true,false,true,false,true]:[true,true,true]))];a[+val]=!a[+val];pick(ctx,'selected',a);}if(verb==='slot')pick(ctx,'slot',+val);if(verb==='apply'&&(ctx.v!==0||(s.firstTitle??'Solve analysis problems').trim()))commit(ctx,'Updated the example calendar locally.');if(verb==='reset')pick(ctx,'saved',false);});
})(globalThis.LemmaCalendar10);
