/* CP LAB / Canvas 海报生成，无外部图片与字体依赖 */
(function (global) {
  'use strict';

  const PAPER = '#F7F4EA';
  const INK = '#111318';
  const BLUE = '#1B3CFF';
  const ORANGE = '#FF5A1F';
  const SANS = '"Arial Black", "PingFang SC", "Microsoft YaHei", sans-serif';
  const MONO = '"Courier New", "SFMono-Regular", monospace';

  function wrapLines(ctx, text, maxWidth) {
    const segments = String(text).match(/[\u4e00-\u9fa5]|[^\u4e00-\u9fa5\s]+|\s+/g) || [];
    const lines = [];
    let line = '';
    segments.forEach(function (seg) {
      if (/^\s+$/.test(seg)) {
        if (line) line += ' ';
        return;
      }
      const test = line + seg;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line.trim());
        line = seg;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line.trim());
    return lines;
  }

  function drawLines(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const lines = wrapLines(ctx, text, maxWidth);
    const limit = maxLines || lines.length;
    for (let i = 0; i < Math.min(limit, lines.length); i += 1) {
      ctx.fillText(lines[i], x, y + i * lineHeight);
    }
    return y + Math.min(limit, lines.length) * lineHeight;
  }

  function drawPill(ctx, text, x, y) {
    ctx.font = '700 26px ' + MONO;
    const w = ctx.measureText(text).width + 36;
    ctx.fillStyle = BLUE;
    ctx.fillRect(x, y, w, 48);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(text, x + 18, y + 33);
    return x + w + 14;
  }

  function draw(result) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1440;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(27,60,255,.13)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= canvas.width; x += 60) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += 60) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    ctx.fillStyle = BLUE;
    ctx.fillRect(0, 0, canvas.width, 132);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 46px ' + SANS;
    ctx.fillText('CP LAB', 64, 74);
    ctx.font = '700 24px ' + MONO;
    ctx.fillText('RELATIONSHIP TRANSMISSION / 关系信号报告', 64, 108);
    ctx.textAlign = 'right';
    ctx.fillText(result.code || 'EXP-0000', canvas.width - 64, 82);
    ctx.textAlign = 'left';

    ctx.fillStyle = INK;
    ctx.font = '900 92px ' + SANS;
    let cursorY = 268;
    cursorY = drawLines(ctx, result.name, 64, cursorY, 900, 104, 3);

    ctx.fillStyle = ORANGE;
    ctx.fillRect(64, cursorY + 14, 320, 16);
    ctx.fillStyle = BLUE;
    ctx.font = '900 34px ' + SANS;
    ctx.fillText(result.relation || '未知关系', 64, cursorY + 78);

    ctx.fillStyle = INK;
    ctx.font = '900 72px ' + SANS;
    const ax = 70;
    const bx = 590;
    ctx.fillStyle = BLUE;
    ctx.fillRect(ax - 14, cursorY + 116, 380, 132);
    ctx.fillRect(bx - 14, cursorY + 116, 380, 132);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(String(result.a).slice(0, 7), ax, cursorY + 206);
    ctx.fillText(String(result.b).slice(0, 7), bx, cursorY + 206);
    ctx.fillStyle = ORANGE;
    ctx.font = '900 88px ' + SANS;
    ctx.fillText('×', 486, cursorY + 222);

    const indexY = cursorY + 320;
    ctx.fillStyle = BLUE;
    ctx.font = '900 168px ' + SANS;
    ctx.fillText(String(result.index) + '%', 64, indexY + 130);
    ctx.font = '700 24px ' + MONO;
    ctx.fillStyle = INK;
    ctx.fillText('CP 指数 / ENTERTAINMENT ONLY', 420, indexY + 60);
    ctx.fillRect(420, indexY + 84, 520, 20);
    ctx.fillStyle = ORANGE;
    ctx.fillRect(420, indexY + 84, Math.round(520 * Math.min(100, Math.max(0, result.index)) / 100), 20);
    ctx.fillStyle = INK;
    ctx.font = '700 22px ' + MONO;
    ctx.fillText('娱乐化评分 · 非科学测量', 420, indexY + 134);

    let tagX = 64;
    let tagY = indexY + 172;
    (result.tags || []).forEach(function (tag) {
      const next = drawPill(ctx, tag, tagX, tagY);
      if (next > 940) { tagX = 64; tagY += 66; } else { tagX = next; }
    });

    const storyY = tagY + 106;
    ctx.fillStyle = INK;
    ctx.font = '900 30px ' + SANS;
    ctx.fillText('关系设定', 64, storyY);
    ctx.font = '500 28px ' + SANS;
    drawLines(ctx, result.setup || '', 64, storyY + 48, 940, 42, 2);

    ctx.fillStyle = INK;
    ctx.font = '900 30px ' + SANS;
    ctx.fillText('实验记录', 64, storyY + 176);
    ctx.font = '500 26px ' + SANS;
    drawLines(ctx, result.story || '', 64, storyY + 224, 940, 40, 4);

    ctx.save();
    ctx.translate(930, 1290);
    ctx.rotate(-0.16);
    ctx.fillStyle = ORANGE;
    ctx.fillRect(-118, -36, 236, 72);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 34px ' + SANS;
    ctx.textAlign = 'center';
    ctx.fillText('离谱认证', 0, 12);
    ctx.restore();
    ctx.textAlign = 'left';

    ctx.fillStyle = INK;
    ctx.fillRect(0, 1372, canvas.width, 68);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 36px ' + SANS;
    ctx.fillText('CP.FS.KG', 64, 1416);
    ctx.font = '700 22px ' + MONO;
    ctx.fillText('EVERYTHING HAS A PAIR.', 340, 1414);

    return canvas;
  }

  function download(result) {
    if (!result) return;
    const canvas = draw(result);
    const filename = 'CP-' + (result.code || 'EXP').replace(/[^A-Za-z0-9-]/g, '') + '.png';
    if (canvas.toBlob) {
      canvas.toBlob(function (blob) {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        global.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      }, 'image/png');
    } else {
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  }

  global.CP_POSTER = { draw: draw, download: download };
})(window);
