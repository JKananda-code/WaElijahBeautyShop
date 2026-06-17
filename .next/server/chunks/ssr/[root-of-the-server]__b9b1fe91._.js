module.exports = [
"[project]/wa-elijah-Beautyshop/.next-internal/server/app/services/[slug]/page/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[project]/wa-elijah-Beautyshop/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/wa-elijah-Beautyshop/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/wa-elijah-Beautyshop/lib/data.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MPESA_TILL",
    ()=>MPESA_TILL,
    "WHATSAPP_NUMBER",
    ()=>WHATSAPP_NUMBER,
    "products",
    ()=>products,
    "services",
    ()=>services
]);
const services = [
    {
        id: "braids",
        slug: "knotless-braids",
        name: "Knotless Braids",
        priceFrom: 3500,
        duration: "3-4 hrs",
        description: "Neat, lightweight, long-lasting"
    },
    {
        id: "wig",
        slug: "wig-installation",
        name: "Wig Installation",
        priceFrom: 2500,
        duration: "1.5 hrs",
        description: "Glueless / frontal lay, flawless melt"
    },
    {
        id: "silk",
        slug: "silk-press",
        name: "Silk Press",
        priceFrom: 2800,
        duration: "2 hrs",
        description: "Silky straight, healthy shine"
    },
    {
        id: "bridal",
        slug: "bridal-styling",
        name: "Bridal Styling",
        priceFrom: 12000,
        duration: "Trial incl.",
        description: "Elegant bridal & bridal party"
    },
    {
        id: "natural",
        slug: "natural-hair-care",
        name: "Natural Hair Care",
        priceFrom: 2500,
        duration: "1.5 hrs",
        description: "Wash day, deep treatment, style"
    },
    {
        id: "weave",
        slug: "sew-in-weave",
        name: "Sew-in Weave",
        priceFrom: 4000,
        duration: "3 hrs",
        description: "Full / closure sew-in"
    }
];
const products = [
    {
        id: "p1",
        slug: "shea-moisture-leave-in",
        name: "Shea Moisture Leave-In Conditioner",
        price: 1850,
        category: "haircare",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600",
        description: "Hydrating curl leave-in"
    },
    {
        id: "p2",
        slug: "edge-control-strong",
        name: "Edge Control - Strong Hold",
        price: 950,
        category: "haircare",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
        description: "24hr sleek edges"
    },
    {
        id: "p3",
        slug: "human-hair-bundles-18in",
        name: "Human Hair Bundles 18in",
        price: 14500,
        category: "bundles",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600",
        description: "Body wave, 100% virgin"
    },
    {
        id: "p4",
        slug: "velvet-matte-lip-set",
        name: "Velvet Matte Lip Set",
        price: 1650,
        category: "makeup",
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
        description: "Nude essentials, 3pc"
    },
    {
        id: "p5",
        slug: "growth-oil-rosemary",
        name: "Growth Oil - Rosemary Mint",
        price: 1200,
        category: "haircare",
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600",
        description: "Scalp nourishing"
    },
    {
        id: "p6",
        slug: "hot-comb-ceramic",
        name: "Hot Comb - Ceramic",
        price: 3200,
        category: "tools",
        image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600",
        description: "For sleek press"
    }
];
const WHATSAPP_NUMBER = "254721923921";
const MPESA_TILL = "5XXXXX"; // replace when your Till arrives
}),
"[project]/wa-elijah-Beautyshop/app/services/[slug]/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ServicePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/lib/data.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/next/dist/client/app-dir/link.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
;
;
;
;
async function ServicePage({ params }) {
    const { slug } = await params;
    const s = __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["services"].find((x)=>x.slug === slug || x.id === slug);
    if (!s) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "max-w-3xl mx-auto px-6 py-16",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                href: "/#services",
                className: "text-sm text-plum underline",
                children: "← All services"
            }, void 0, false, {
                fileName: "[project]/wa-elijah-Beautyshop/app/services/[slug]/page.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "font-display text-5xl text-plum mt-4",
                children: s.name
            }, void 0, false, {
                fileName: "[project]/wa-elijah-Beautyshop/app/services/[slug]/page.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-neutral-600 mt-2",
                children: [
                    s.description,
                    " · ",
                    s.duration
                ]
            }, void 0, true, {
                fileName: "[project]/wa-elijah-Beautyshop/app/services/[slug]/page.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-xl mt-3",
                children: [
                    "from KSh ",
                    s.priceFrom.toLocaleString()
                ]
            }, void 0, true, {
                fileName: "[project]/wa-elijah-Beautyshop/app/services/[slug]/page.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: `https://wa.me/${__TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["WHATSAPP_NUMBER"]}?text=${encodeURIComponent("Hi WaElijah, I'd like to book " + s.name)}`,
                target: "_blank",
                className: "inline-block mt-6 bg-plum text-white px-5 py-3 rounded-full",
                children: "Book on WhatsApp"
            }, void 0, false, {
                fileName: "[project]/wa-elijah-Beautyshop/app/services/[slug]/page.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/wa-elijah-Beautyshop/app/services/[slug]/page.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
}),
"[project]/wa-elijah-Beautyshop/app/services/[slug]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/wa-elijah-Beautyshop/app/services/[slug]/page.tsx [app-rsc] (ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b9b1fe91._.js.map