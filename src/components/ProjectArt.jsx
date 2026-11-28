// Hand-built SVG compositions for each concept project (no stock imagery).
const W = 800, H = 640

function Browser({ x, y, w, h, fg, bg, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="14" fill={bg} />
      <rect width={w} height="34" rx="14" fill={fg} opacity=".08" />
      {[0, 1, 2].map((i) => <circle key={i} cx={20 + i * 16} cy="17" r="5" fill={fg} opacity=".25" />)}
      <g transform="translate(0 34)">{children}</g>
    </g>
  )
}

const ART = {
  'senja-seduh': ({ bg, fg, accent }) => (
    <>
      <rect width={W} height={H} fill={bg} />
      <defs><clipPath id="ss-cup"><rect x="0" y="0" width={W} height="330" /></clipPath></defs>
      <circle cx="400" cy="320" r="118" fill={accent} clipPath="url(#ss-cup)" />
      <path d="M262 330h276l-30 170a24 24 0 0 1-24 20H316a24 24 0 0 1-24-20Z" fill={fg} />
      <path d="M538 360h22a40 40 0 0 1 0 80h-30" fill="none" stroke={fg} strokeWidth="18" />
      {[0, 1, 2].map((i) => <rect key={i} x={300 + i * 70} y={366 + i * 0} width="60" height="5" rx="2.5" fill={bg} opacity=".35" />)}
      <text x="400" y="590" textAnchor="middle" fill={fg} fontFamily="var(--f-sans)" fontWeight="650" fontSize="44" letterSpacing="-1.5">senja seduh</text>
      <text x="740" y="80" textAnchor="end" fill={fg} opacity=".6" fontFamily="var(--f-serif)" fontStyle="italic" fontSize="24">kopi untuk pulang</text>
    </>
  ),
  'lumi-skin': ({ bg, fg, accent }) => (
    <>
      <rect width={W} height={H} fill={bg} />
      <Browser x={90} y={80} w={620} h={480} fg={fg} bg="#fbf6f2">
        <circle cx="46" cy="40" r="14" fill={accent} />
        <circle cx="52" cy="36" r="12" fill="#fbf6f2" />
        <text x="70" y="47" fill={fg} fontFamily="var(--f-sans)" fontWeight="600" fontSize="17">lumi</text>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={330 + i * 64} y="36" width="44" height="7" rx="3.5" fill={fg} opacity=".25" />)}
        <text x="40" y="150" fill={fg} fontFamily="var(--f-serif)" fontSize="50">Kulit sehat,</text>
        <text x="40" y="202" fill={fg} fontFamily="var(--f-serif)" fontStyle="italic" fontSize="50">tanpa drama.</text>
        <rect x="40" y="236" width="220" height="8" rx="4" fill={fg} opacity=".2" />
        <rect x="40" y="254" width="170" height="8" rx="4" fill={fg} opacity=".2" />
        <rect x="40" y="290" width="150" height="44" rx="22" fill={fg} />
        <text x="115" y="318" textAnchor="middle" fill="#fbf6f2" fontFamily="var(--f-sans)" fontSize="14" fontWeight="600">Reservasi</text>
        <rect x="350" y="90" width="230" height="300" rx="115" fill={accent} opacity=".35" />
        <circle cx="465" cy="215" r="70" fill={accent} opacity=".7" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${40 + i * 100} 370)`}>
            <rect width="88" height="50" rx="10" fill={bg} />
            <rect x="12" y="14" width="50" height="6" rx="3" fill={fg} opacity=".4" />
            <rect x="12" y="28" width="34" height="6" rx="3" fill={accent} />
          </g>
        ))}
      </Browser>
    </>
  ),
  'bolu-ranah': ({ bg, fg, accent }) => (
    <>
      <rect width={W} height={H} fill={bg} />
      <g transform="translate(400 250)">
        <path d="M-170 40 Q-150 -20 -190 -70 Q-120 -40 -90 -10 Q-40 -60 0 -110 Q40 -60 90 -10 Q120 -40 190 -70 Q150 -20 170 40Z" fill={fg} />
        <rect x="-150" y="40" width="300" height="16" rx="8" fill={accent} />
      </g>
      <text x="400" y="400" textAnchor="middle" fill={fg} fontFamily="var(--f-sans)" fontWeight="800" fontSize="96" letterSpacing="-4">bolu</text>
      <text x="400" y="470" textAnchor="middle" fill={fg} fontFamily="var(--f-sans)" fontWeight="500" fontSize="40" letterSpacing="14">RANAH</text>
      <g transform="translate(70 520)">
        {['pandan', 'gula aren', 'keju'].map((t, i) => (
          <g key={t} transform={`translate(${i * 150} 0)`}>
            <rect width="136" height="56" rx="28" fill="none" stroke={fg} strokeWidth="2" />
            <circle cx="28" cy="28" r="10" fill={[`#4f8a4b`, accent, '#f7f1dc'][i]} stroke={fg} strokeWidth="1.5" />
            <text x="48" y="34" fill={fg} fontFamily="var(--f-sans)" fontSize="16" fontWeight="550">{t}</text>
          </g>
        ))}
      </g>
    </>
  ),
  ruangkerja: ({ bg, fg, accent }) => (
    <>
      <rect width={W} height={H} fill={bg} />
      <g transform="translate(110 160)">
        <rect width="250" height="250" rx="58" fill={accent} />
        <text x="125" y="170" textAnchor="middle" fill={bg} fontFamily="var(--f-sans)" fontWeight="700" fontSize="140" letterSpacing="-10">rk</text>
      </g>
      <g transform="translate(450 70)">
        <rect width="250" height="500" rx="38" fill="#24211d" />
        <rect x="14" y="14" width="222" height="472" rx="28" fill={fg} />
        <text x="34" y="80" fill={bg} fontFamily="var(--f-sans)" fontWeight="650" fontSize="24" letterSpacing="-0.5">Pilih meja</text>
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={34 + (i % 3) * 64} y={110 + Math.floor(i / 3) * 64} width="52" height="52" rx="12" fill={i === 4 ? accent : bg} opacity={i === 4 ? 1 : [0.12, 0.25][i % 2]} />
        ))}
        <rect x="34" y="400" width="182" height="52" rx="26" fill={bg} />
        <text x="125" y="432" textAnchor="middle" fill={fg} fontFamily="var(--f-sans)" fontSize="15" fontWeight="600">Pesan · 2 jam</text>
      </g>
      <text x="110" y="500" fill={fg} fontFamily="var(--f-sans)" fontWeight="600" fontSize="38" letterSpacing="-1.5">ruangkerja</text>
    </>
  ),
  'tenun-lane': ({ bg, fg, accent }) => (
    <>
      <rect width={W} height={H} fill={bg} />
      <g opacity=".14" stroke={fg} strokeWidth="10">
        {Array.from({ length: 16 }, (_, i) => <line key={'a' + i} x1={i * 54} y1="0" x2={i * 54} y2={H} />)}
        {Array.from({ length: 13 }, (_, i) => <line key={'b' + i} x1="0" y1={i * 54} x2={W} y2={i * 54} />)}
      </g>
      <g transform="translate(250 150)" fill="none" strokeLinecap="square" strokeWidth="34">
        <path d="M0 20H180M90 20V320" stroke={fg} />
        <path d="M230 20V300H330" stroke={accent} />
        <path d="M60 150H360" stroke={fg} strokeDasharray="34 34" opacity=".9" />
      </g>
      <text x="400" y="560" textAnchor="middle" fill={fg} fontFamily="var(--f-sans)" fontWeight="500" fontSize="30" letterSpacing="18">TENUN LANE</text>
    </>
  ),
  'sekar-wening': ({ bg, fg, accent }) => (
    <>
      <rect width={W} height={H} fill="#e3dccf" />
      <Browser x={90} y={70} w={620} h={500} fg={fg} bg={bg}>
        <text x="36" y="48" fill={fg} fontFamily="var(--f-serif)" fontSize="22">Sekar Wening, S.H., M.Kn.</text>
        <rect x="36" y="64" width="548" height="1" fill={fg} opacity=".2" />
        <text x="36" y="122" fill={fg} fontFamily="var(--f-sans)" fontWeight="600" fontSize="30" letterSpacing="-1">Dokumen yang perlu dibawa</text>
        <text x="36" y="152" fill={accent} fontFamily="var(--f-sans)" fontSize="15" fontWeight="550">Akta Jual Beli Tanah</text>
        {['KTP & KK penjual dan pembeli', 'Sertifikat tanah asli', 'PBB 5 tahun terakhir', 'NPWP kedua pihak', 'Surat persetujuan pasangan'].map((t, i) => (
          <g key={t} transform={`translate(36 ${180 + i * 46})`}>
            <rect width="22" height="22" rx="5" fill="none" stroke={fg} strokeWidth="1.5" />
            {i < 3 && <path d="M5 11l4 4 8-9" fill="none" stroke={accent} strokeWidth="2.2" />}
            <text x="36" y="16" fill={fg} fontFamily="var(--f-sans)" fontSize="16">{t}</text>
          </g>
        ))}
        <rect x="400" y="180" width="184" height="220" rx="12" fill={fg} opacity=".06" />
        <text x="420" y="214" fill={fg} fontFamily="var(--f-sans)" fontSize="13" opacity=".6">JAM LAYANAN</text>
        <text x="420" y="244" fill={fg} fontFamily="var(--f-sans)" fontSize="18" fontWeight="600">Sen–Jum</text>
        <text x="420" y="268" fill={fg} fontFamily="var(--f-sans)" fontSize="18">08.00–16.00</text>
        <rect x="420" y="320" width="144" height="44" rx="22" fill={fg} />
        <text x="492" y="348" textAnchor="middle" fill={bg} fontFamily="var(--f-sans)" fontSize="14" fontWeight="600">Unduh PDF</text>
      </Browser>
    </>
  ),
}

export default function ProjectArt({ project, wide = false }) {
  const Art = ART[project.slug]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${project.name} — ${project.tagline}`} style={wide ? { background: project.palette.bg } : undefined}>
      <Art {...project.palette} />
    </svg>
  )
}
