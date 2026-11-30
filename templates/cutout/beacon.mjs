// Original six-second look test. Scene coordinates use a 540 x 960 portrait canvas.
export const durationSeconds = 6;

const clamp = (n) => Math.min(1, Math.max(0, n));
const easeOut = (n) => 1 - (1 - clamp(n)) ** 3;
const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const rect = (x, y, w, h, fill, radius = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}"/>`;

function room(lit) {
  const ribs = [16, 128, 404, 516].map((x) => rect(x, 46, 9, 694, '#54626a')).join('');
  const stars = [[110,252],[142,298],[294,247],[333,318],[403,255],[227,240],[178,350]]
    .map(([x,y]) => circle(x,y,1.6,'#c1ddda')).join('');
  return rect(0,0,540,960,'#344451') + ribs +
    rect(56,194,428,372,'#23333b',74) + rect(69,208,402,343,'#586f89',65) +
    stars + circle(354,290,26,'#ecd69e') +
    path('M70 460 Q115 435 161 457 T249 459 T341 459 T430 457 L470 451 V510 Q465 550 432 550 H110 Q70 548 70 519Z','#3d6072') +
    path('M69 490 Q119 463 166 485 T268 490 T360 486 T471 484 V518 Q466 550 432 550 H110 Q70 548 69 519Z','#2b4b5b') +
    rect(258,208,15,345,'#36454f') + rect(69,375,402,12,'#36454f') +
    path('M0 707 H540 V960 H0Z','#685349') +
    path('M0 707 H540 V743 H0Z','#403b39') +
    path('M0 860 L540 828 V834 L0 870Z','#56473f') +
    rect(26,107,84,39,'#263a42',4) + [40,58,76,94].map(x=>rect(x,117,5,17,'#78908b')).join('') +
    (lit ? '<ellipse cx="402" cy="413" rx="135" ry="169" fill="url(#light)"/>' : '');
}

function keeper(raised, surprised) {
  const ink = '#352e30', skin = '#d79870', teal = '#487e7b';
  return `<g transform="translate(171 565)">` +
    '<ellipse cx="2" cy="167" rx="79" ry="11" fill="#302f31" opacity=".36"/>' +
    rect(-37,86,25,72,'#33434a',7) + rect(10,86,25,72,'#33434a',7) +
    rect(-44,151,34,13,ink,6) + rect(9,151,35,13,ink,6) +
    path('M-37 36 Q-18 22 0 25 Q28 23 43 43 L51 108 Q0 125 -48 108Z',teal) +
    path('M-43 75 Q-27 93 -10 95 L-9 114 L-48 108Z','#386362') +
    path('M-15 29 L0 47 L16 29 L8 23 L-9 23Z','#e1b485') +
    rect(-41,44,24,54,teal,12) + circle(-28,97,10,skin) +
    (raised ? path('M31 44 Q42 40 52 47 L76 25 L88 39 L58 71 Q49 75 37 65Z',teal) +
       circle(83,31,11,skin) : rect(27,43,23,53,teal,11) + circle(39,96,10,skin)) +
    '<ellipse cy="-15" rx="47" ry="51" fill="#d79870"/>' +
    circle(-46,-12,7,skin) + circle(46,-12,7,skin) +
    path('M-46 -24 Q-51 -60 -36 -69 Q9 -92 35 -67 Q48 -56 46 -33 L36 -35 Q16 -51 -14 -46 Q-33 -43 -46 -24Z','#be6844') +
    path('M-49 -46 Q-3 -67 43 -48 L48 -34 Q0 -49 -48 -30Z','#df8a59') +
    '<ellipse cx="-15" cy="-16" rx="14" ry="15" fill="#fff2d7"/><ellipse cx="12" cy="-17" rx="14" ry="15" fill="#fff2d7"/>' +
    circle(-10,-17,4.2,ink) + circle(17,-18,4.2,ink) +
    path(surprised ? 'M-30 -36 Q-18 -48 -7 -38 L-7 -34 Q-21 -40 -30 -32Z M4 -38 Q16 -49 30 -40 L30 -36 Q17 -42 4 -34Z' :
      'M-30 -31 L-9 -37 L-8 -32 L-29 -27Z M3 -37 L28 -34 L29 -29 L4 -32Z',ink) +
    (surprised ? '<ellipse cx="3" cy="9" rx="7" ry="8.5" fill="#57393a"/>' :
      path('M-8 8 Q4 13 17 4 Q8 21 -8 11Z',ink)) + '</g>';
}

function lamp(lit, t) {
  const glass = lit ? '#ffe5a1' : '#829b9f';
  const handle = t < 2.42 ? -30 : 26;
  return rect(315,564,136,135,'#3e5256',10) + rect(326,577,114,103,'#587074',8) +
    rect(338,427,87,126,glass,18) +
    path('M350 444 L374 435 L350 513Z',lit?'#fff4cd':'#bad3d1') +
    (lit ? circle(381,495,18,'#fff7d8') : circle(381,495,13,'#5d747a')) +
    [350,409].map(x=>rect(x,422,6,132,'#695444')).join('') +
    path('M329 432 L349 403 L410 403 L434 432Z','#ba8151') +
    rect(331,547,101,20,'#b78453',6) + circle(380,631,20,'#32454c') +
    `<g transform="rotate(${handle} 380 631)">` + rect(376,586,8,45,'#d3ae76',4) +
    circle(380,586,10,'#df855c') + '</g>';
}

function sparks(t) {
  const p=clamp((t-2.42)/0.42);
  if (p === 0 || p === 1) return '';
  const points = [[-1,-0.55],[0.6,-1],[1,0.2],[-0.4,0.8]];
  return points.map(([dx,dy],i)=>{
    const x=380+dx*(16+46*easeOut(p)), y=623+dy*(12+44*easeOut(p));
    return `<g transform="translate(${x} ${y}) scale(${(1-p)*(i===0?1.35:1)})">`+
      path('M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z','#ffdf92')+'</g>';
  }).join('');
}

export function drawBeacon(seconds) {
  const t=Math.min(durationSeconds,Math.max(0,seconds));
  const lit=t>=2.42;
  // Cut to a detail, then a reaction. Only the final wide has a moving camera.
  const detail=t>=1.8 && t<2.9, reaction=t>=2.9 && t<4.15;
  const zoom=detail ? 2.65 : reaction ? 2.05 : t>=4.15 ? 1.08-0.08*easeOut((t-4.15)/1.55) : 1;
  const focal=detail ? [380,584] : reaction ? [171,553] : [270,480];
  const lightStrength=lit ? 0.72 + 0.06*Math.sin((t-2.42)*4) : 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 540 960">
    <defs><radialGradient id="light"><stop stop-color="#ffe2a2" stop-opacity="${lightStrength}"/>
    <stop offset="1" stop-color="#ffd171" stop-opacity="0"/></radialGradient></defs>
    <g transform="translate(270 480) scale(${zoom}) translate(${-focal[0]} ${-focal[1]})">
    ${room(lit)}${keeper(t>=1.1 && t<4.15, t>=2.9 && t<4.15)}${lamp(lit,t)}${sparks(t)}
    </g></svg>`;
}
