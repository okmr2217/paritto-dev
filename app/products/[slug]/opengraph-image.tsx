import { ImageResponse } from 'next/og'
import fs from 'fs/promises'
import path from 'path'
import { getProduct, getProducts } from '@/lib/products'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

async function loadFont(weight: 400 | 700): Promise<ArrayBuffer> {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@${weight}`,
    {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1',
      },
    }
  ).then((res) => res.text())

  const url = css.match(/src: url\(([^)]+)\)/)?.[1]
  if (!url) throw new Error(`Font not found (weight: ${weight})`)
  return fetch(url).then((res) => res.arrayBuffer())
}

const STATUS_LABELS: Record<string, string> = {
  IDEA: '構想',
  DEVELOPING: '開発中',
  ACTIVE: '運用中',
  PAUSED: '休止',
  ENDED: '終了',
  ABANDONED: '廃案',
}

const STATUS_BADGE: Record<string, { bg: string; text: string; border: string }> = {
  IDEA: { bg: '#f8fafc', text: '#475569', border: '#e2e8f0' },
  DEVELOPING: { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' },
  ACTIVE: { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
  PAUSED: { bg: '#fef2f2', text: '#b91c1c', border: '#fecaca' },
  ENDED: { bg: '#f3f4f6', text: '#4b5563', border: '#d1d5db' },
  ABANDONED: { bg: '#f5f5f4', text: '#57534e', border: '#d6d3d1' },
}

export const dynamicParams = false

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.id }))
}

async function loadIcon(icon: string | null): Promise<string | null> {
  if (!icon) return null
  try {
    const buf = await fs.readFile(path.join(process.cwd(), 'public', icon))
    const ext = path.extname(icon).slice(1).toLowerCase()
    const mime = ext === 'svg' ? 'image/svg+xml' : ext === 'jpg' ? 'image/jpeg' : `image/${ext}`
    return `data:${mime};base64,${buf.toString('base64')}`
  } catch {
    return null
  }
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const product = getProduct(slug)

  const [fontRegular, fontBold] = await Promise.all([loadFont(400), loadFont(700)])

  const name = product?.name ?? 'プロダクト'
  const description = product?.description ?? ''
  const iconUrl = await loadIcon(product?.icon ?? null)
  const status = product?.status ?? null
  const stacks = (product?.stacks ?? []).slice(0, 6)
  const d = product?.releasedAt ? new Date(product.releasedAt) : null
  const releaseDateStr = d ? `${d.getUTCFullYear()}/${d.getUTCMonth() + 1}/${d.getUTCDate()}` : null

  const badge = status ? STATUS_BADGE[status] : null
  const statusLabel = status ? (STATUS_LABELS[status] ?? status) : ''

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          backgroundColor: '#f9fafb',
          display: 'flex',
          flexDirection: 'column',
          padding: '60px',
          fontFamily: 'NotoSansJP',
        }}
      >
        {/* Main row */}
        <div style={{ display: 'flex', flex: 1, gap: '48px' }}>
          {/* Left column */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {/* Icon + name + status badge */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '32px',
                marginBottom: '28px',
              }}
            >
              {iconUrl ? (
                <img
                  src={iconUrl}
                  width={128}
                  height={128}
                  alt=""
                  style={{ borderRadius: '16px', flexShrink: 0 }}
                />
              ) : (
                <div
                  style={{
                    width: '128px',
                    height: '128px',
                    borderRadius: '16px',
                    backgroundColor: '#f3f4f6',
                    color: '#111827',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '36px',
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {name.charAt(0)}
                </div>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div
                  style={{
                    display: 'flex',
                    fontSize: '64px',
                    fontWeight: 700,
                    color: '#111827',
                    lineHeight: 1.1,
                  }}
                >
                  {name}
                </div>
                {badge ? (
                <div
                  style={{
                    display: 'flex',
                    backgroundColor: badge.bg,
                    color: badge.text,
                    borderRadius: '9999px',
                    padding: '5px 14px',
                    fontSize: '15px',
                    fontWeight: 500,
                    border: `1px solid ${badge.border}`,
                    alignSelf: 'flex-start',
                  }}
                >
                  {statusLabel}
                </div>
                ) : null}
              </div>
            </div>

            {description ? (
              <div
                style={{
                  display: 'flex',
                  fontSize: '22px',
                  color: '#4b5563',
                  lineHeight: 1.6,
                  marginBottom: '24px',
                }}
              >
                {description}
              </div>
            ) : null}

            <div style={{ display: 'flex', flex: 1 }} />

            {stacks.length > 0 ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {stacks.map((tech) => (
                  <div
                    key={tech}
                    style={{
                      display: 'flex',
                      backgroundColor: '#f3f4f6',
                      color: '#111827',
                      borderRadius: '9999px',
                      padding: '6px 16px',
                      fontSize: '15px',
                      fontWeight: 500,
                      border: '1px solid #bfdbfe',
                    }}
                  >
                    {tech}
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          {/* Right column – stat cards */}
          <div
            style={{
              width: '200px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              justifyContent: 'center',
            }}
          >
            {releaseDateStr ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  padding: '20px',
                  backgroundColor: '#ffffff',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    fontSize: '20px',
                    fontWeight: 700,
                    color: '#111827',
                    lineHeight: 1.2,
                    textAlign: 'center',
                  }}
                >
                  {releaseDateStr}
                </div>
                <div
                  style={{
                    display: 'flex',
                    fontSize: '13px',
                    color: '#9ca3af',
                    marginTop: '8px',
                  }}
                >
                  公開日
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '24px',
          }}
        >
          <div style={{ display: 'flex', fontSize: '16px', color: '#6b7280', fontWeight: 500 }}>
            paritto.dev
          </div>
          <div style={{ display: 'flex', fontSize: '14px', color: '#9ca3af' }}>
            {`paritto.dev/products/${slug}`}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'NotoSansJP', data: fontRegular, weight: 400 },
        { name: 'NotoSansJP', data: fontBold, weight: 700 },
      ],
    }
  )
}
