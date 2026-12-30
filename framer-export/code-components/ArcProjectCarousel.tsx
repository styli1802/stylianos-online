import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

export interface ProjectCardItem {
    eyebrow: string
    title: string
    summary: string
    category: string
    image?: string
    link: string
}

interface ArcProjectCarouselProps {
    cards: ProjectCardItem[]
    showFilters: boolean
    darkMode: boolean
    cardWidth: number
    cardHeight: number
    spacingX: number
    dropFactor: number
    tiltDeg: number
    ctaLabel: string
    style?: React.CSSProperties
}

function getArcCardOffset(
    index: number,
    activeIndex: number,
    total: number
): number {
    if (total <= 1) return 0
    const raw = index - activeIndex
    if (total >= 3) {
        const wrapped = ((raw % total) + total) % total
        return wrapped > total / 2 ? wrapped - total : wrapped
    }
    return raw
}

const DEFAULT_CARDS: ProjectCardItem[] = [
    {
        eyebrow: "68% ENGAGEMENT LIFT",
        title: "CRO Strategy & A/B Test Design",
        summary:
            "Turning funnel leaks into measurable revenue at Compare the Market.",
        category: "CRO & E-com",
        image: "https://ais-pre-6l7gh26k3upigmomdub2bn-1048919440328.europe-west2.run.app/assets/cro-ab/t01-control-vs-variant.png",
        link: "/projects/cro-strategy-a-b-test-design",
    },
    {
        eyebrow: "15+ ENTERPRISE TEAMS",
        title: "Enterprise Design Systems",
        summary:
            "Scaling UI consistency and cutting design-to-dev turnaround by 40%.",
        category: "Design Systems",
        image: "https://ais-pre-6l7gh26k3upigmomdub2bn-1048919440328.europe-west2.run.app/assets/suricata/suricata-docs-overview.png",
        link: "/projects/design-system",
    },
    {
        eyebrow: "3X ENGAGEMENT LIFT",
        title: "AI-Driven Personalisation",
        summary:
            "Driving add-to-basket conversion through smart ML feature design.",
        category: "AI & AR",
        image: "https://ais-pre-6l7gh26k3upigmomdub2bn-1048919440328.europe-west2.run.app/assets/ai-personalisation/ai-personalisation-cover.png",
        link: "/projects/personalised-experience",
    },
    {
        eyebrow: "+30% ADD-TO-CART",
        title: "Currys AR Point & Place",
        summary:
            "Bringing retail products to life with calm mobile AR product visualisation.",
        category: "AI & AR",
        image: "https://ais-pre-6l7gh26k3upigmomdub2bn-1048919440328.europe-west2.run.app/assets/currys-ar/ar-speaker-room-preview.jpg",
        link: "/projects/currys-ar",
    },
    {
        eyebrow: "BRAND UNIFICATION",
        title: "iD Mobile Brand Evolution",
        summary:
            "Unifying web, app, retail, and social behind one digital-first design language.",
        category: "Design Systems",
        image: "https://ais-pre-6l7gh26k3upigmomdub2bn-1048919440328.europe-west2.run.app/assets/id-mobile/id-mobile-logo-grid.png",
        link: "/projects/id-mobile-design-system",
    },
    {
        eyebrow: "5+ → 2 TAPS",
        title: "Less Taps, More Wow",
        summary:
            "Streamlining the Compare the Market mobile app through data-backed redesign.",
        category: "CRO & E-com",
        image: "https://ais-pre-6l7gh26k3upigmomdub2bn-1048919440328.europe-west2.run.app/assets/app-redesign/cinema-before-after.png",
        link: "/projects/app-redesign",
    },
    {
        eyebrow: "RETENTION & LTV",
        title: "Beyond Checkout",
        summary:
            "Transforming Currys post-purchase account and loyalty UX into a retention engine.",
        category: "CRO & E-com",
        image: "https://ais-pre-6l7gh26k3upigmomdub2bn-1048919440328.europe-west2.run.app/assets/beyond-checkout/account-dashboard-responsive.png",
        link: "/projects/beyond-the-buy-now-button",
    },
]

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function ArcProjectCarousel(props: ArcProjectCarouselProps) {
    const {
        cards = DEFAULT_CARDS,
        showFilters = true,
        darkMode = false,
        cardWidth = 366,
        cardHeight = 464,
        spacingX = 408,
        dropFactor = 32,
        tiltDeg = 6.2,
        ctaLabel = "More details",
        style,
    } = props

    const [activeFilter, setActiveFilter] = React.useState<string>("All")
    const [activeIndex, setActiveIndex] = React.useState<number>(
        cards.length >= 3 ? 1 : 0
    )
    const [isCompact, setIsCompact] = React.useState<boolean>(false)
    const pointerStartX = React.useRef<number | null>(null)

    React.useEffect(() => {
        const update = () => setIsCompact(window.innerWidth < 640)
        update()
        window.addEventListener("resize", update, { passive: true })
        return () => window.removeEventListener("resize", update)
    }, [])

    const filters = React.useMemo(() => {
        const unique = Array.from(
            new Set(cards.map((c) => c.category).filter(Boolean))
        )
        return ["All", ...unique]
    }, [cards])

    const visibleCards = React.useMemo(() => {
        if (activeFilter === "All") return cards
        return cards.filter((c) => c.category === activeFilter)
    }, [cards, activeFilter])

    React.useEffect(() => {
        setActiveIndex(visibleCards.length >= 3 ? 1 : 0)
    }, [activeFilter, visibleCards.length])

    const total = visibleCards.length
    const safeActive = total > 0 ? ((activeIndex % total) + total) % total : 0

    const step = (delta: number) => {
        if (total <= 1) return
        setActiveIndex((prev) => (prev + delta + total) % total)
    }

    const effectiveWidth = isCompact ? Math.min(310, cardWidth) : cardWidth
    const effectiveHeight = isCompact ? Math.min(438, cardHeight) : cardHeight
    const effectiveSpacingX = isCompact ? Math.min(308, spacingX) : spacingX
    const effectiveDrop = isCompact ? Math.min(20, dropFactor) : dropFactor
    const effectiveTilt = isCompact ? Math.min(4.2, tiltDeg) : tiltDeg

    const colors = darkMode
        ? {
              cardBg: "#16171a",
              cardBorder: "#2b2d32",
              imgBorder: "#2b2d32",
              ink: "#f4f2ec",
              muted: "#a6a39a",
              btnBg: "#16171a",
              pillInactiveBg: "#202226",
              pillActiveBg: "#f4f2ec",
              pillActiveText: "#0b0b0c",
          }
        : {
              cardBg: "#ffffff",
              cardBorder: "#e2ddd2",
              imgBorder: "#ece9e0",
              ink: "#161513",
              muted: "#5d5b55",
              btnBg: "#ffffff",
              pillInactiveBg: "#ece9e0",
              pillActiveBg: "#161513",
              pillActiveText: "#ffffff",
          }

    return (
        <div
            tabIndex={0}
            role="region"
            aria-label="Selected projects carousel. Use arrow keys to navigate."
            onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                    e.preventDefault()
                    step(-1)
                } else if (e.key === "ArrowRight") {
                    e.preventDefault()
                    step(1)
                }
            }}
            onPointerDown={(e) => {
                pointerStartX.current = e.clientX
            }}
            onPointerUp={(e) => {
                if (pointerStartX.current === null) return
                const dx = e.clientX - pointerStartX.current
                pointerStartX.current = null
                if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1)
            }}
            style={{
                width: "100%",
                fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
                userSelect: "none",
                outline: "none",
                overflow: "visible",
                ...style,
            }}
        >
            <div
                style={{
                    position: "relative",
                    width: "100%",
                    height: effectiveHeight + 56,
                    marginTop: 24,
                    overflow: "visible",
                }}
            >
                {visibleCards.map((card, index) => {
                    const offset = getArcCardOffset(index, safeActive, total)
                    const absOffset = Math.abs(offset)
                    const isCenter = offset === 0
                    const isHidden = absOffset > 2

                    const tx = offset * effectiveSpacingX
                    const ty = absOffset * absOffset * effectiveDrop
                    const rot = Math.max(-2, Math.min(2, offset)) * effectiveTilt
                    const sc = isCenter ? 1 : absOffset === 1 ? 0.96 : 0.91

                    return (
                        <article
                            key={`${card.title}-${index}`}
                            onClick={() => {
                                if (!isCenter) setActiveIndex(index)
                            }}
                            style={{
                                position: "absolute",
                                left: "50%",
                                top: 8,
                                width: effectiveWidth,
                                height: effectiveHeight,
                                boxSizing: "border-box",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                padding: 20,
                                borderRadius: 28,
                                border: `1px solid ${colors.cardBorder}`,
                                backgroundColor: colors.cardBg,
                                color: colors.ink,
                                boxShadow: isCenter
                                    ? "0 24px 60px rgba(22,21,19,0.12)"
                                    : "0 14px 34px rgba(22,21,19,0.08)",
                                transform: `translate(-50%, ${ty}px) translateX(${tx}px) rotate(${rot}deg) scale(${sc})`,
                                zIndex: 30 - absOffset * 5,
                                opacity: isHidden
                                    ? 0
                                    : absOffset === 2
                                      ? 0.78
                                      : absOffset === 1
                                        ? 0.95
                                        : 1,
                                pointerEvents: isHidden ? "none" : "auto",
                                cursor: isCenter ? "default" : "pointer",
                                transition:
                                    "transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, box-shadow 420ms ease",
                            }}
                        >
                            <div>
                                <div
                                    style={{
                                        width: "100%",
                                        aspectRatio: "16 / 10",
                                        borderRadius: 18,
                                        overflow: "hidden",
                                        border: `1px solid ${colors.imgBorder}`,
                                        backgroundColor: "#eceae3",
                                    }}
                                >
                                    {card.image ? (
                                        <img
                                            src={card.image}
                                            alt={card.title}
                                            draggable={false}
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                                display: "block",
                                            }}
                                        />
                                    ) : null}
                                </div>

                                <p
                                    style={{
                                        margin: "20px 0 0",
                                        fontSize: 10,
                                        fontWeight: 600,
                                        letterSpacing: "0.12em",
                                        textTransform: "uppercase",
                                        color: colors.muted,
                                    }}
                                >
                                    {card.eyebrow}
                                </p>
                                <h3
                                    style={{
                                        margin: "6px 0 0",
                                        fontSize: 22,
                                        fontWeight: 800,
                                        lineHeight: 1.2,
                                        letterSpacing: "-0.025em",
                                        color: colors.ink,
                                    }}
                                >
                                    {card.title}
                                </h3>
                                <p
                                    style={{
                                        margin: "10px 0 0",
                                        fontSize: 14,
                                        lineHeight: 1.55,
                                        color: colors.muted,
                                    }}
                                >
                                    {card.summary}
                                </p>
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    paddingTop: 12,
                                }}
                            >
                                <a
                                    href={card.link || "#"}
                                    onClick={(e) => {
                                        if (!isCenter) {
                                            e.preventDefault()
                                            setActiveIndex(index)
                                        }
                                    }}
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 6,
                                        fontSize: 14,
                                        fontWeight: 600,
                                        color: colors.ink,
                                        textDecoration: "none",
                                    }}
                                >
                                    <span>{ctaLabel}</span>
                                    <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        </article>
                    )
                })}
            </div>

            {total > 1 && (
                <div
                    role="group"
                    aria-label="Carousel navigation"
                    style={{
                        position: "relative",
                        zIndex: 40,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 12,
                        marginTop: 4,
                    }}
                >
                    <button
                        type="button"
                        onClick={() => step(-1)}
                        aria-label="Previous project"
                        style={{
                            width: 44,
                            height: 44,
                            borderRadius: 9999,
                            border: `1px solid ${colors.cardBorder}`,
                            backgroundColor: colors.btnBg,
                            color: colors.ink,
                            fontSize: 18,
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        ‹
                    </button>
                    <button
                        type="button"
                        onClick={() => step(1)}
                        aria-label="Next project"
                        style={{
                            width: 44,
                            height: 44,
                            borderRadius: 9999,
                            border: `1px solid ${colors.cardBorder}`,
                            backgroundColor: colors.btnBg,
                            color: colors.ink,
                            fontSize: 18,
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        ›
                    </button>
                </div>
            )}

            {showFilters && filters.length > 2 && (
                <div
                    role="tablist"
                    aria-label="Filter projects"
                    style={{
                        position: "relative",
                        zIndex: 40,
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        marginTop: 28,
                    }}
                >
                    {filters.map((filter) => {
                        const isActive = activeFilter === filter
                        return (
                            <button
                                key={filter}
                                role="tab"
                                type="button"
                                aria-selected={isActive}
                                onClick={() => setActiveFilter(filter)}
                                style={{
                                    minHeight: 40,
                                    padding: "6px 24px",
                                    borderRadius: 9999,
                                    border: "none",
                                    fontSize: 14,
                                    fontWeight: 500,
                                    cursor: "pointer",
                                    backgroundColor: isActive
                                        ? colors.pillActiveBg
                                        : colors.pillInactiveBg,
                                    color: isActive
                                        ? colors.pillActiveText
                                        : colors.ink,
                                    transition: "background-color 200ms ease",
                                }}
                            >
                                {filter}
                            </button>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

addPropertyControls(ArcProjectCarousel, {
    darkMode: {
        type: ControlType.Boolean,
        title: "Dark Mode",
        defaultValue: false,
    },
    showFilters: {
        type: ControlType.Boolean,
        title: "Show Filters",
        defaultValue: true,
    },
    ctaLabel: {
        type: ControlType.String,
        title: "CTA Label",
        defaultValue: "More details",
    },
    cardWidth: {
        type: ControlType.Number,
        title: "Card Width",
        defaultValue: 366,
        min: 280,
        max: 440,
    },
    cardHeight: {
        type: ControlType.Number,
        title: "Card Height",
        defaultValue: 464,
        min: 380,
        max: 560,
    },
    spacingX: {
        type: ControlType.Number,
        title: "Arc Spacing",
        defaultValue: 408,
        min: 260,
        max: 500,
    },
    dropFactor: {
        type: ControlType.Number,
        title: "Arc Curve",
        defaultValue: 32,
        min: 0,
        max: 80,
    },
    tiltDeg: {
        type: ControlType.Number,
        title: "Card Tilt",
        defaultValue: 6.2,
        min: 0,
        max: 14,
        step: 0.2,
    },
    cards: {
        type: ControlType.Array,
        title: "Projects",
        defaultValue: DEFAULT_CARDS,
        control: {
            type: ControlType.Object,
            controls: {
                eyebrow: { type: ControlType.String, title: "Eyebrow" },
                title: { type: ControlType.String, title: "Title" },
                summary: {
                    type: ControlType.String,
                    title: "Summary",
                    displayTextArea: true,
                },
                category: { type: ControlType.String, title: "Category" },
                image: { type: ControlType.Image, title: "Image" },
                link: { type: ControlType.Link, title: "Link" },
            },
        },
    },
})
