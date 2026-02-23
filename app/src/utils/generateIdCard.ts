/**
 * generateIdCard.ts
 * Pure Canvas 2D renderer for the SocioSports National Sports ID Card.
 * Produces a high-resolution PNG data URL (960×1620 at 3x scale).
 */

export interface IdCardData {
    name: string;
    role: 'ATHLETE' | 'TRAINER' | 'GENERAL' | string;
    sportsId: string;
    location: string;
    profileImage: string | null; // data URL, blob URL, or http URL
}

// ─── Constants ───────────────────────────────────────────────────────────────
const SCALE = 3;
const W = 320 * SCALE;  // 960
const H = 540 * SCALE;  // 1620
const R = 40 * SCALE;   // border radius
const PAD = 24 * SCALE; // horizontal padding

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Draw a rounded rectangle path */
function roundRect(
    ctx: CanvasRenderingContext2D,
    x: number, y: number, w: number, h: number, r: number
) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
}

/** Load an image from URL and return an HTMLImageElement */
function loadImage(url: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('Image failed to load'));
        img.src = url;
    });
}

/** Try to fetch the image and convert to a data URL (CORS-safe) */
async function fetchImageAsDataUrl(url: string): Promise<string> {
    if (url.startsWith('data:')) return url;
    const res = await fetch(url, { mode: 'cors' });
    const blob = await res.blob();
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
}

/** Create a gradient initials avatar on a small offscreen canvas */
function createInitialsAvatar(initial: string): HTMLCanvasElement {
    const size = 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#f97316');
    grad.addColorStop(1, '#9a3412');
    ctx.fillStyle = grad;
    // rounded rect
    const r = size * 0.22;
    roundRect(ctx, 0, 0, size, size, r);
    ctx.fill();
    // letter
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${size * 0.48}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initial, size / 2, size / 2 + size * 0.02);
    return c;
}

// ─── Main export ─────────────────────────────────────────────────────────────

export async function generateIdCard(data: IdCardData): Promise<string> {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;

    // ── 1. Card background ────────────────────────────────────────────────────
    // Clip to rounded rect
    roundRect(ctx, 0, 0, W, H, R);
    ctx.clip();

    // Solid dark fill
    ctx.fillStyle = '#0a0d14';
    ctx.fillRect(0, 0, W, H);

    // Subtle blue→orange diagonal gradient overlay
    const bgGrad = ctx.createLinearGradient(0, H, W, 0);
    bgGrad.addColorStop(0, 'rgba(59,130,246,0.08)');
    bgGrad.addColorStop(0.5, 'rgba(0,0,0,0)');
    bgGrad.addColorStop(1, 'rgba(249,115,22,0.08)');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Top white glow
    const topGlow = ctx.createLinearGradient(0, 0, 0, 96 * SCALE);
    topGlow.addColorStop(0, 'rgba(255,255,255,0.04)');
    topGlow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, W, 96 * SCALE);

    // Cross-hatch texture (subtle)
    ctx.globalAlpha = 0.03;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    for (let i = -H; i < W + H; i += 4 * SCALE) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + H, H);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(i + H, 0);
        ctx.lineTo(i, H);
        ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // ── 2. Card border ────────────────────────────────────────────────────────
    ctx.save();
    roundRect(ctx, 0, 0, W, H, R);
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.lineWidth = 2 * SCALE;
    ctx.stroke();
    ctx.restore();

    // ── 3. Header section ─────────────────────────────────────────────────────
    const headerY = PAD;

    // Smart ID chip (gold gradient rect)
    const chipW = 30 * SCALE;
    const chipH = 21 * SCALE;
    const chipX = PAD;
    const chipY = headerY;
    const chipGrad = ctx.createLinearGradient(chipX, chipY, chipX + chipW, chipY + chipH);
    chipGrad.addColorStop(0, '#facc15');
    chipGrad.addColorStop(0.3, '#fde68a');
    chipGrad.addColorStop(0.6, '#facc15');
    chipGrad.addColorStop(1, '#ca8a04');
    roundRect(ctx, chipX, chipY, chipW, chipH, 3 * SCALE);
    ctx.fillStyle = chipGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Chip lines
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1;
    // horizontal
    ctx.beginPath();
    ctx.moveTo(chipX + 2, chipY + chipH / 2);
    ctx.lineTo(chipX + chipW - 2, chipY + chipH / 2);
    ctx.stroke();
    // vertical
    ctx.beginPath();
    ctx.moveTo(chipX + chipW / 3, chipY + 2);
    ctx.lineTo(chipX + chipW / 3, chipY + chipH - 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(chipX + (chipW * 2) / 3, chipY + 2);
    ctx.lineTo(chipX + (chipW * 2) / 3, chipY + chipH - 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // "SMART ID CORE" label
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.font = `800 ${6 * SCALE}px sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('SMART ID CORE', chipX, chipY + chipH + 4 * SCALE);

    // "NATIONAL SPORTS IDENTITY" — right side
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.font = `900 ${8 * SCALE}px sans-serif`;
    ctx.textAlign = 'right';
    const nsiX = W - PAD;
    ctx.fillText('NATIONAL', nsiX, headerY);
    ctx.fillText('SPORTS', nsiX, headerY + 10 * SCALE);
    ctx.fillText('IDENTITY', nsiX, headerY + 20 * SCALE);

    // ── 4. Profile avatar ─────────────────────────────────────────────────────
    const avatarSize = 130 * SCALE;
    const avatarR = 28 * SCALE;
    const avatarX = (W - avatarSize) / 2;
    const avatarY = 100 * SCALE;

    // Outer border glow
    const borderPad = 5 * SCALE;
    const outerSize = avatarSize + borderPad * 2;
    const outerX = avatarX - borderPad;
    const outerY = avatarY - borderPad;
    const outerGrad = ctx.createLinearGradient(outerX, outerY, outerX + outerSize, outerY + outerSize);
    outerGrad.addColorStop(0, 'rgba(255,255,255,0.18)');
    outerGrad.addColorStop(1, 'rgba(255,255,255,0.03)');
    roundRect(ctx, outerX, outerY, outerSize, outerSize, avatarR + borderPad * 0.5);
    ctx.fillStyle = outerGrad;
    ctx.fill();

    // Inner avatar clip
    let avatarImg: HTMLCanvasElement | HTMLImageElement | null = null;

    if (data.profileImage) {
        try {
            // Try to get the image as data URL first to avoid CORS
            let imgSrc = data.profileImage;
            if (imgSrc.startsWith('http')) {
                try {
                    imgSrc = await fetchImageAsDataUrl(imgSrc);
                } catch {
                    // If CORS blocks it, try direct load
                }
            }
            avatarImg = await loadImage(imgSrc);
        } catch {
            avatarImg = null;
        }
    }

    // Fallback to initials
    if (!avatarImg) {
        avatarImg = createInitialsAvatar(
            data.name.trim().charAt(0).toUpperCase() || 'S'
        );
    }

    // Draw avatar
    ctx.save();
    roundRect(ctx, avatarX, avatarY, avatarSize, avatarSize, avatarR);
    ctx.clip();

    // If it's a real photo, fill the background first
    if (avatarImg instanceof HTMLImageElement) {
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(avatarX, avatarY, avatarSize, avatarSize);

        // Cover-fit the image
        const imgW = avatarImg.naturalWidth;
        const imgH = avatarImg.naturalHeight;
        const imgAspect = imgW / imgH;
        const boxAspect = 1; // square
        let sx = 0, sy = 0, sw = imgW, sh = imgH;
        if (imgAspect > boxAspect) {
            sw = imgH;
            sx = (imgW - sw) / 2;
        } else {
            sh = imgW;
            sy = (imgH - sh) / 2;
        }
        ctx.drawImage(avatarImg, sx, sy, sw, sh, avatarX, avatarY, avatarSize, avatarSize);
    } else {
        // It's a canvas (initials), just draw it
        ctx.drawImage(avatarImg, avatarX, avatarY, avatarSize, avatarSize);
    }
    ctx.restore();

    // Avatar border
    roundRect(ctx, avatarX, avatarY, avatarSize, avatarSize, avatarR);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1.5 * SCALE;
    ctx.stroke();

    // ── 5. Holographic verification badge ──────────────────────────────────────
    const badgeSize = 36 * SCALE;
    const badgeX = avatarX + avatarSize - badgeSize * 0.55;
    const badgeY = avatarY + avatarSize - badgeSize * 0.55;

    const badgeGrad = ctx.createLinearGradient(badgeX, badgeY, badgeX + badgeSize, badgeY + badgeSize);
    badgeGrad.addColorStop(0, '#60a5fa');
    badgeGrad.addColorStop(0.5, '#a78bfa');
    badgeGrad.addColorStop(1, '#f97316');
    ctx.beginPath();
    ctx.arc(badgeX + badgeSize / 2, badgeY + badgeSize / 2, badgeSize / 2, 0, Math.PI * 2);
    ctx.fillStyle = badgeGrad;
    ctx.globalAlpha = 0.85;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 1.5 * SCALE;
    ctx.stroke();

    // Shield checkmark icon
    const cx = badgeX + badgeSize / 2;
    const cy = badgeY + badgeSize / 2;
    const iconSize = badgeSize * 0.38;

    // Shield shape
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy - iconSize);
    ctx.lineTo(cx + iconSize * 0.85, cy - iconSize * 0.55);
    ctx.lineTo(cx + iconSize * 0.85, cy + iconSize * 0.15);
    ctx.quadraticCurveTo(cx + iconSize * 0.85, cy + iconSize * 0.7, cx, cy + iconSize);
    ctx.quadraticCurveTo(cx - iconSize * 0.85, cy + iconSize * 0.7, cx - iconSize * 0.85, cy + iconSize * 0.15);
    ctx.lineTo(cx - iconSize * 0.85, cy - iconSize * 0.55);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.fill();
    ctx.restore();

    // Checkmark inside shield
    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 2.5 * SCALE;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - iconSize * 0.3, cy);
    ctx.lineTo(cx - iconSize * 0.05, cy + iconSize * 0.3);
    ctx.lineTo(cx + iconSize * 0.35, cy - iconSize * 0.2);
    ctx.stroke();

    // ── 6. Name and role ───────────────────────────────────────────────────────
    const nameY = avatarY + avatarSize + 28 * SCALE;

    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${22 * SCALE}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    // Truncate long names
    const displayName = data.name.toUpperCase();
    let nameFontSize = 22 * SCALE;
    ctx.font = `900 ${nameFontSize}px sans-serif`;
    while (ctx.measureText(displayName).width > W - PAD * 2 && nameFontSize > 12 * SCALE) {
        nameFontSize -= SCALE;
        ctx.font = `900 ${nameFontSize}px sans-serif`;
    }
    ctx.fillText(displayName, W / 2, nameY);

    // Role badge pill
    const roleLabel = data.role === 'TRAINER' ? 'COACH' : data.role || 'ATHLETE';
    const pillY = nameY + nameFontSize + 10 * SCALE;
    const pillTextSize = 8 * SCALE;
    ctx.font = `900 ${pillTextSize}px sans-serif`;
    const pillTextW = ctx.measureText(roleLabel).width;
    const pillPadX = 14 * SCALE;
    const pillPadY = 5 * SCALE;
    const pillW = pillTextW + pillPadX * 2 + 10 * SCALE; // extra for dot
    const pillH = pillTextSize + pillPadY * 2;
    const pillX = (W - pillW) / 2;

    // Pill background
    roundRect(ctx, pillX, pillY, pillW, pillH, pillH / 2);
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Green dot
    const dotR = 2.5 * SCALE;
    const dotX = pillX + pillPadX + dotR;
    const dotY = pillY + pillH / 2;
    ctx.beginPath();
    ctx.arc(dotX, dotY, dotR, 0, Math.PI * 2);
    ctx.fillStyle = '#22c55e';
    ctx.fill();

    // Role text
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = `900 ${pillTextSize}px sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(roleLabel, dotX + dotR + 6 * SCALE, dotY + SCALE * 0.5);

    // ── 7. Divider + Member Sports ID ─────────────────────────────────────────
    const dividerY = pillY + pillH + 18 * SCALE;

    // Gradient divider line
    const divGrad = ctx.createLinearGradient(PAD * 2, 0, W - PAD * 2, 0);
    divGrad.addColorStop(0, 'rgba(255,255,255,0)');
    divGrad.addColorStop(0.5, 'rgba(255,255,255,0.1)');
    divGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = divGrad;
    ctx.fillRect(PAD * 2, dividerY, W - PAD * 4, 1.5 * SCALE);

    // "MEMBER SPORTS ID" label
    const idLabelY = dividerY + 14 * SCALE;
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.font = `800 ${7 * SCALE}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('M E M B E R   S P O R T S   I D', W / 2, idLabelY);

    // Sports ID number
    const idValueY = idLabelY + 12 * SCALE;
    ctx.fillStyle = '#f97316';
    ctx.font = `900 ${20 * SCALE}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    // Add letter spacing manually
    const idChars = data.sportsId.split('');
    const charSpacing = 5 * SCALE;
    const totalIdW = idChars.reduce((sum, ch) => sum + ctx.measureText(ch).width + charSpacing, 0) - charSpacing;
    let idDrawX = (W - totalIdW) / 2;
    for (const ch of idChars) {
        const charW = ctx.measureText(ch).width;
        ctx.fillText(ch, idDrawX + charW / 2, idValueY);
        idDrawX += charW + charSpacing;
    }

    // Subtle orange glow behind ID
    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.shadowColor = '#f97316';
    ctx.shadowBlur = 30 * SCALE;
    ctx.fillStyle = '#f97316';
    ctx.fillRect(W / 2 - 60 * SCALE, idValueY - 2 * SCALE, 120 * SCALE, 22 * SCALE);
    ctx.restore();

    // ── 8. Footer: Region/Hub + Barcode ────────────────────────────────────────
    const footerY = H - PAD - 30 * SCALE;

    // "REGION / HUB" label
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.font = `800 ${6 * SCALE}px sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('REGION / HUB', PAD, footerY);

    // Location value
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${9 * SCALE}px sans-serif`;
    ctx.textBaseline = 'top';
    const locationText = (data.location || 'Pan India').toUpperCase();
    // Truncate if too long
    let locDisplay = locationText;
    while (ctx.measureText(locDisplay).width > W * 0.45 && locDisplay.length > 5) {
        locDisplay = locDisplay.slice(0, -1);
    }
    if (locDisplay !== locationText) locDisplay += '…';
    ctx.fillText(locDisplay, PAD, footerY + 9 * SCALE);

    // Barcode area (right side)
    const barWidths = [1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1];
    const barHeights = [80, 65, 90, 72, 95, 68, 85, 75, 88, 60, 78, 92];
    const barMaxH = 20 * SCALE;
    const barGap = 2 * SCALE;
    const totalBarW = barWidths.reduce((s, w) => s + w * SCALE + barGap, 0) - barGap;
    const barAreaPad = 8 * SCALE;
    const barAreaW = totalBarW + barAreaPad * 2;
    const barAreaH = barMaxH + 16 * SCALE + barAreaPad * 2;
    const barAreaX = W - PAD - barAreaW;
    const barAreaY = footerY - 4 * SCALE;

    // Barcode background
    roundRect(ctx, barAreaX, barAreaY, barAreaW, barAreaH, 6 * SCALE);
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Draw bars
    let barX = barAreaX + barAreaPad;
    const barBaseY = barAreaY + barAreaPad + barMaxH;
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    for (let i = 0; i < barWidths.length; i++) {
        const bw = barWidths[i] * SCALE;
        const bh = (barHeights[i] / 100) * barMaxH;
        ctx.fillRect(barX, barBaseY - bh, bw, bh);
        barX += bw + barGap;
    }

    // Barcode label
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.font = `400 ${5 * SCALE}px monospace`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText('SS-V0.1-2026', barAreaX + barAreaW - barAreaPad, barBaseY + 4 * SCALE);

    // ── 9. Glass glint overlay ─────────────────────────────────────────────────
    ctx.save();
    ctx.globalAlpha = 0.02;
    const glintGrad = ctx.createLinearGradient(0, H, W, 0);
    glintGrad.addColorStop(0, 'rgba(255,255,255,0)');
    glintGrad.addColorStop(0.45, 'rgba(255,255,255,0)');
    glintGrad.addColorStop(0.5, 'rgba(255,255,255,1)');
    glintGrad.addColorStop(0.55, 'rgba(255,255,255,0)');
    glintGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glintGrad;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    return canvas.toDataURL('image/png');
}
