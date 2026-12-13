"use strict";

// All scheduling is derived from the child's answer history, including imported backups.
// Spacing and level cutoffs are practice defaults, not age norms.
const dailyPlan = (() => {
  const order = "alif baa mim sin ha dal ayn ra kaf waw tah jim sad lam nun fa".split(" ")
    .concat("taa haa zay shin qaf dad ya thaa kha dhal ghayn zah".split(" "));
  const validPair = pair => Array.isArray(pair) && pair.length === 2 && pair[0] !== pair[1] &&
    pair.every(id => typeof id === "string" && order.includes(id));
  const dateNumber = day => Date.parse(day + "T00:00:00Z") / 86400000;
  // Short early gaps: a five-year-old forgets dot patterns within days, so review sooner at first.
  const intervals = [1,1,2,4,7,14];

  function status(entries, today) {
    const byDay = new Map();
    const misses = new Map();
    let lastIssue, lastSeen;
    for (const e of entries) {
      const date = dateNumber(e.day);
      if (!Number.isFinite(date) || date > today) continue;
      const skill = e.kind === "support" ? e.task : e.kind;
      const ok = skill === "name" ? e.result === "named" : e.kind !== "support" && e.choice === e.letter;
      if (!ok && order.includes(e.choice)) misses.set(e.choice, 1 + (misses.get(e.choice) || 0));
      const row = byDay.get(date) || {};
      // Lock each skill to its first daily attempt. Repeating today cannot erase the first result.
      if (e.source === "daily" && row[skill] === undefined) row[skill] = ok;
      if (!ok) lastIssue = date;
      lastSeen = date;
      byDay.set(date, row);
    }
    let level = 0, checked, assisted = false;
    for (const [date,row] of byDay) {
      if (Object.values(row).includes(false)) {
        level = 0;
        checked = date;
        assisted = true;
      } else if (row.find && row.sound) {
        // Extra practice before a review is due neither promotes nor postpones the letter.
        if (checked === undefined || date >= checked + intervals[level]) {
          level = Math.min(level + 1, intervals.length - 1);
          checked = date;
          assisted = false;
        }
      }
    }
    if (lastIssue !== undefined && (checked === undefined || lastIssue > checked)) {
      level = 0;
      assisted = true;
      checked = lastIssue;
    }
    const due = checked === undefined ? lastSeen : checked + intervals[level];
    const confused = [...misses].sort((a,b)=>b[1]-a[1])[0]?.[0];
    return { level, due, assisted, confused, seen:lastSeen !== undefined, today:byDay.get(today) || {} };
  }

  function schedule(events, day) {
    const today = dateNumber(day);
    const records = events.filter(e => e.profile === "age5" && e.day <= day);
    const finished = records.filter(e => e.kind === "daily");
    const attempts = records.filter(e=>["name","match","find","sound","support"].includes(e.kind));
    const stats = Object.fromEntries(order.map(id=>[id,status(attempts.filter(e=>e.letter === id),today)]));
    const pending = order.filter(id=>stats[id].due <= today)
      .sort((a,b)=> Number(stats[b].assisted)-Number(stats[a].assisted) ||
        Number(stats[b].level===1)-Number(stats[a].level===1) || stats[a].due-stats[b].due);
    const previous = finished.filter(e=>e.day===day).at(-1);
    const fresh = order.filter(id=>!stats[id].seen);
    const familiar = order.filter(id=>stats[id].level>0);
    // Without a protected slot for new material, a growing review queue can crowd it out forever.
    // Allow one new letter after two review days, unless there is a miss or a first follow-up due.
    const recentPairs = [...new Map(finished.map(e=>[e.day,e.pair])).entries()].slice(-2);
    const reviewedTwice = recentPairs.length === 2 && recentPairs.every(([d,pair])=>
      pair.every(id=>attempts.some(e=>e.letter===id && e.day<d && e.source==="daily")));
    const waiting = stats[pending[0]];
    const introduce = fresh.length && (!waiting || (reviewedTwice && !waiting.assisted && waiting.level>1));
    const first = introduce ? fresh[0] : pending[0] || order.slice().sort((a,b)=>stats[a].due-stats[b].due)[0];
    const family = dotGroups.find(group=>group.includes(first));
    const unlike = id => id !== first && !family.includes(id);
    // When both shapes are familiar, practise a real confusion or a close visual neighbour.
    const neighbour = [stats[first].confused,...family].find(id=>id && id!==first && stats[id].level>0);
    const support = familiar.filter(unlike).sort((a,b)=>stats[a].due-stats[b].due);
    const contrast = pending.find(unlike) || support[0] || fresh.find(unlike) || order.find(unlike);
    const second = stats[first].level && neighbour && (pending.includes(neighbour) || pending.length<2)
      ? neighbour : contrast;
    return {
      stats, pending, finished, today, complete:!!previous,
      pair: previous?.pair || [first,second]
    };
  }

  // Older letters that are due, or were missed most recently, come back as a short warm-up.
  function warmups(pair, stats) {
    const older = order.filter(id=>!pair.includes(id) && stats[id].seen)
      .sort((a,b)=>Number(stats[b].assisted)-Number(stats[a].assisted) || stats[a].due-stats[b].due || stats[a].level-stats[b].level);
    return older.slice(0,2).map(id=>{
      const family = dotGroups.find(group=>group.includes(id)) || [];
      const rival = [stats[id].confused, ...shuffle(family)].find(other=>other && other!==id && order.includes(other))
        || shuffle(order.filter(other=>other!==id))[0];
      return {type:"sound",id,options:shuffle([id,rival]),warm:true};
    });
  }

  function steps(pair, stats, adult) {
    const list = [];
    const add = (type,id) => list.push({type,id,options:shuffle(pair)});
    list.push(...warmups(pair, stats));
    const ready = pair.filter(id=>stats[id].level>0);
    const learning = pair.filter(id=>!ready.includes(id));
    // Let the adult hear spontaneous recall before demonstrating the answer.
    if (adult) for (const id of shuffle(pair)) if (stats[id].seen) add("speak",id);
    for (const id of shuffle(ready)) add("sound",id);
    const related = dotGroups.some(group=>pair.every(id=>group.includes(id)));
    // New or forgotten letters start with their picture story before any question.
    for (const id of learning) {
      add("story",id);
      add("trace",id);
      if (!stats[id].seen) add("match",id);
    }
    if (related) {
      const [first, second] = shuffle(pair);
      add("compare",pair[0]);
      add("dots",first);
      add("clue",second);
    } else {
      if (!learning.length) add("trace",pair[0]);
      const dotted = shuffle(pair).find(id=>arabicLetters[id].dots>0);
      if (dotted) add("dots",dotted);
    }
    // Use random order, including occasional consecutive repeats, to avoid turn taking as a cue.
    const asks = [...pair.map(id=>["find",id]),...learning.map(id=>["sound",id])];
    for (const [type,id] of shuffle(asks)) add(type,id);
    for (const id of shuffle(pair)) if (!adult || !stats[id].seen) add(adult?"speak":"say",id);
    return list;
  }
  return { schedule, steps, validPair, order };
})();
