// Registration-free, transparent, one-color ink plus a single highlighted route.
function playMark(i) {
  const orange = '#fa4711', ink = '#191917';
  const line = (d, color=ink, width=1.35, dash='') =>
    `<path d="${d}" stroke="${color}" stroke-width="${width}"${dash ? ' stroke-dasharray="'+dash+'"' : ''}/>`;
  const guide = d => line(d, ink, 1, '2 3');
  const ring = (x, y, r=2.35, c=ink) =>
    `<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="1.35"/>`;
  const dots = points => points.map(([x,y]) => ring(x,y)).join('');
  const crosses = points => line(points.map(([x,y]) =>
    `M${x-2.1} ${y-2.1}l4.2 4.2m0-4.2l-4.2 4.2`).join(''), ink, 1.55);
  const front = (x=41,y=38) => dots([[x-14,y],[x-7,y],[x+7,y],[x+14,y]]) +
    line(`M${x-2.35} ${y-2.35}h4.7v4.7h-4.7z`);
  // Open chevrons indicate a player's route. Capped lines indicate a block.
  const route = (d,x,y,angle=-90,hot=false) => {
    const color = hot ? orange : ink, width = hot ? 2.25 : 1.4;
    const tip = hot ? 'M-5 -3 0 0 -5 3' : 'M-4 -2.5 0 0 -4 2.5';
    return line(d,color,width) + `<g transform="translate(${x} ${y}) rotate(${angle})">${line(tip,color,width)}</g>`;
  };
  const hot = (d,x,y,a) => route(d,x,y,a,true);
  const plays = [
    // Passing options
    () => front() + dots([[8,38],[19,42],[41,48],[51,48],[65,42],[74,38]]) +
      route('M8 35V18L22 6',22,6,-41) + route('M19 39V28L30 21',30,21,-32) +
      route('M74 35V6',74,6) + guide('M47 33L54 19') +
      hot('M65 38V23L45 5',45,5,-138),
    // Zone handoff
    () => guide('M12 17Q23 1 34 17M52 17Q65 1 78 17M34 21Q41 15 57 25') +
      crosses([[23,17],[41,25],[65,17]]) + dots([[10,43],[25,48],[69,43]]) +
      route('M10 40V20L5 12',5,12,-122) + route('M69 40V31H78',78,31,0) +
      hot('M25 44V31Q25 26 30 22L52 5',52,5,-38),
    // Vertical projection of the ball's flight
    () => line('M4 32L25 21 78 33 57 46Z',ink,1.15) +
      guide('M12 32L69 33M25 35V15M40 37V6M55 39V13') +
      ring(12,32) + crosses([[69,33]]) + hot('M14 29Q40 -17 67 29',67,29,60),
    // A five-by-five array, lit along a corner route
    () => Array.from({length:25},(_,n) => {
      const x = n%5, y = Math.floor(n/5);
      return (x===2 && y<4 || y===0 && x>2) ? '' : ring(21+x*10,8+y*9,1.8);
    }).join('') + hot('M41 40V13Q41 8 46 8H71',71,8,0),
    // A drive across the yard lines
    () => guide('M15 6V48M32 6V48M49 6V48M66 6V48') +
      crosses([[25,15],[41,36],[55,14],[71,39]]) + dots([[7,40],[9,28],[10,18],[22,33],[55,45]]) +
      hot('M11 40H25L39 25H55L73 7',73,7,-45),
    // Receiver in motion
    () => front(40,35) + dots([[7,35],[16,39],[40,48],[66,36],[74,32]]) +
      route('M7 32V6',7,6) + route('M74 29V16H58',58,16,180) +
      crosses([[27,17],[40,17],[52,26]]) +
      line('M20 39C33 39 46 52 64 40',orange,1.8,'2 3') + hot('M66 31Q65 25 57 19L38 5',38,5,-144),
    // Pick and roll
    () => line('M6 5H76M31 5V20H51V5M31 20A10 10 0 0 0 51 20M36 9H46',ink,1) +
      ring(41,13,2) + line('M13 5V17C13 47 69 47 69 17V5',ink,1) +
      dots([[6,17],[23,43],[42,48],[58,29],[76,16]]) + crosses([[24,26],[38,24],[63,17]]) +
      route('M46 48Q64 48 71 32',71,32,-66) + hot('M20 41Q11 25 22 17Q28 13 35 13',35,13,0),
    // Branching choices
    () => dots([[8,42],[25,42],[43,48],[56,42],[73,42]]) +
      line('M8 38V18H25V38M56 38V18H73V38M25 30H56') +
      route('M8 18V6',8,6) + route('M73 18V6',73,6) +
      hot('M43 44V30L25 18V6',25,6),
    // Vital signs
    () => crosses([[12,12],[32,17],[52,12],[71,15]]) + front(42,43) +
      dots([[6,32],[72,42]]) + hot('M10 32H22L28 24 34 32 41 6 48 36 55 26 61 32H77',77,32,0),
    // Crossing concepts
    () => front(41,39) + dots([[8,40],[18,44],[41,49],[64,44],[74,40]]) +
      route('M8 37V16L3 10',3,10,-130) + route('M74 37V16L79 10',79,10,-50) +
      route('M64 41V28L27 6',27,6,-149) + hot('M18 41V28L55 6',55,6,-31),
    // Sweep behind a pulling guard
    () => front(44,31) + dots([[7,34],[22,31],[44,40],[44,49],[74,31]]) +
      crosses([[26,20],[41,14],[56,19],[72,10]]) +
      line('M7 31V18H12M12 15V21M30 28L37 21M34 18L40 24M58 28L64 20M61 18L67 22') +
      guide('M37 35Q28 44 20 35') + hot('M40 49C12 49 16 34 16 25Q16 6 44 6H59',59,6,0)
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="82" height="54" viewBox="0 0 82 54" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${(plays[i]||plays[0])()}</svg>`;
}
