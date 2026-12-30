import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

interface FloatingShapesBackdropProps {
    mintColor: string
    blueColor: string
    amberColor: string
    pinkColor: string
    showPinkShape: boolean
    style?: React.CSSProperties
}

/**
 * Ambient geometric shapes behind sections (honours prefers-reduced-motion).
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight any-prefer-fixed
 */
export function FloatingShapesBackdrop(props: FloatingShapesBackdropProps) {
    const {
        mintColor = "#38eb84",
        blueColor = "#4c8bf5",
        amberColor = "rgba(244, 184, 58, 0.85)",
        pinkColor = "rgba(240, 139, 232, 0.8)",
        showPinkShape = false,
        style,
    } = props

    return (
        <div
            aria-hidden="true"
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                overflow: "hidden",
                pointerEvents: "none",
                ...style,
            }}
        >
            <style>{`
                @keyframes stylianos-float-x {
                    0%, 100% { transform: translateX(0px); }
                    25% { transform: translateX(var(--amp-x, 18px)); }
                    75% { transform: translateX(calc(var(--amp-x, 18px) * -1)); }
                }
                @keyframes stylianos-float-y {
                    0%, 100% { transform: translateY(0px); }
                    25% { transform: translateY(var(--amp-y, 20px)); }
                    75% { transform: translateY(calc(var(--amp-y, 20px) * -1)); }
                }
                @keyframes stylianos-float-r {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(var(--amp-r, 9deg)); }
                    75% { transform: rotate(calc(var(--amp-r, 9deg) * -1)); }
                }
                .s-shape-a { --amp-x: 18px; --amp-y: 22px; --amp-r: 10deg; animation: stylianos-float-x 7.5s ease-in-out infinite, stylianos-float-y 13.1s ease-in-out infinite, stylianos-float-r 10.7s ease-in-out infinite; animation-composition: add; }
                .s-shape-b { --amp-x: 22px; --amp-y: 16px; --amp-r: 8deg; animation: stylianos-float-x 9.2s ease-in-out infinite reverse, stylianos-float-y 16.4s ease-in-out infinite, stylianos-float-r 13.1s ease-in-out infinite reverse; animation-composition: add; }
                .s-shape-c { --amp-x: 14px; --amp-y: 24px; --amp-r: 12deg; animation: stylianos-float-x 8.4s ease-in-out infinite, stylianos-float-y 14.9s ease-in-out infinite reverse, stylianos-float-r 11.8s ease-in-out infinite; animation-composition: add; }
                .s-shape-d { --amp-x: 20px; --amp-y: 18px; --amp-r: 7deg; animation: stylianos-float-x 10.3s ease-in-out infinite reverse, stylianos-float-y 18.2s ease-in-out infinite reverse, stylianos-float-r 14.5s ease-in-out infinite; animation-composition: add; }
                @media (prefers-reduced-motion: reduce) {
                    .s-shape-a, .s-shape-b, .s-shape-c, .s-shape-d { animation: none; }
                }
            `}</style>

            <div
                className="s-shape-a"
                style={{
                    position: "absolute",
                    right: "6%",
                    top: 52,
                    width: 288,
                    height: 288,
                    borderRadius: 52,
                    backgroundColor: mintColor,
                }}
            />
            <div
                className="s-shape-b"
                style={{
                    position: "absolute",
                    left: -24,
                    bottom: 78,
                    width: 288,
                    height: 288,
                    borderRadius: "50%",
                    backgroundColor: blueColor,
                }}
            />
            <div
                className="s-shape-c"
                style={{
                    position: "absolute",
                    left: "12%",
                    top: 74,
                    width: 112,
                    height: 112,
                    borderRadius: 34,
                    backgroundColor: amberColor,
                }}
            />
            {showPinkShape && (
                <div
                    className="s-shape-d"
                    style={{
                        position: "absolute",
                        right: "2%",
                        top: "50%",
                        marginTop: -128,
                        width: 256,
                        height: 256,
                        borderRadius: 56,
                        backgroundColor: pinkColor,
                    }}
                />
            )}
        </div>
    )
}

addPropertyControls(FloatingShapesBackdrop, {
    mintColor: {
        type: ControlType.Color,
        title: "Mint Shape",
        defaultValue: "#38eb84",
    },
    blueColor: {
        type: ControlType.Color,
        title: "Blue Shape",
        defaultValue: "#4c8bf5",
    },
    amberColor: {
        type: ControlType.Color,
        title: "Amber Shape",
        defaultValue: "rgba(244, 184, 58, 0.85)",
    },
    showPinkShape: {
        type: ControlType.Boolean,
        title: "Show Pink Shape",
        defaultValue: false,
    },
    pinkColor: {
        type: ControlType.Color,
        title: "Pink Shape",
        defaultValue: "rgba(240, 139, 232, 0.8)",
    },
})
