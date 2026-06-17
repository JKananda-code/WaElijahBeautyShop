module.exports = [
"[project]/wa-elijah-Beautyshop/lib/cart.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/zustand/esm/react.mjs [app-ssr] (ecmascript)");
"use client";
;
const useCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["create"])((set, get)=>({
        items: [],
        open: false,
        add: (p)=>set((s)=>{
                const found = s.items.find((i)=>i.id === p.id);
                return {
                    items: found ? s.items.map((i)=>i.id === p.id ? {
                            ...i,
                            qty: i.qty + 1
                        } : i) : [
                        ...s.items,
                        {
                            ...p,
                            qty: 1
                        }
                    ],
                    open: true
                };
            }),
        remove: (id)=>set((s)=>({
                    items: s.items.filter((i)=>i.id !== id)
                })),
        setOpen: (open)=>set({
                open
            }),
        total: ()=>get().items.reduce((sum, i)=>sum + i.price * i.qty, 0)
    }));
}),
"[project]/wa-elijah-Beautyshop/components/Header.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-ssr] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$cart$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/lib/cart.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function Header() {
    const { items, setOpen } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$cart$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCart"])();
    const count = items.reduce((n, i)=>n + i.qty, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-black/5",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-6xl mx-auto px-6 h-16 flex items-center justify-between",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    href: "/",
                    className: "font-display text-[22px] text-plum",
                    children: "Wa-Elijah Beauty Shop & Salon"
                }, void 0, false, {
                    fileName: "[project]/wa-elijah-Beautyshop/components/Header.tsx",
                    lineNumber: 11,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "hidden md:flex gap-8 text-sm text-charcoal/80",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#services",
                            children: "Services"
                        }, void 0, false, {
                            fileName: "[project]/wa-elijah-Beautyshop/components/Header.tsx",
                            lineNumber: 13,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#shop",
                            children: "Shop"
                        }, void 0, false, {
                            fileName: "[project]/wa-elijah-Beautyshop/components/Header.tsx",
                            lineNumber: 14,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#gallery",
                            children: "Gallery"
                        }, void 0, false, {
                            fileName: "[project]/wa-elijah-Beautyshop/components/Header.tsx",
                            lineNumber: 15,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#book",
                            children: "Book"
                        }, void 0, false, {
                            fileName: "[project]/wa-elijah-Beautyshop/components/Header.tsx",
                            lineNumber: 16,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#contact",
                            children: "Contact"
                        }, void 0, false, {
                            fileName: "[project]/wa-elijah-Beautyshop/components/Header.tsx",
                            lineNumber: 17,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/wa-elijah-Beautyshop/components/Header.tsx",
                    lineNumber: 12,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>setOpen(true),
                    className: "relative p-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                            size: 20
                        }, void 0, false, {
                            fileName: "[project]/wa-elijah-Beautyshop/components/Header.tsx",
                            lineNumber: 20,
                            columnNumber: 11
                        }, this),
                        count > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "absolute -top-1 -right-1 bg-plum text-white text-[11px] rounded-full px-1.5",
                            children: count
                        }, void 0, false, {
                            fileName: "[project]/wa-elijah-Beautyshop/components/Header.tsx",
                            lineNumber: 21,
                            columnNumber: 25
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/wa-elijah-Beautyshop/components/Header.tsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/wa-elijah-Beautyshop/components/Header.tsx",
            lineNumber: 10,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/wa-elijah-Beautyshop/components/Header.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
}),
"[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CartDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$cart$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/lib/cart.ts [app-ssr] (ecmascript)");
"use client";
;
;
function CartDrawer() {
    const { items, open, setOpen, total, remove } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$cart$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCart"])();
    if (!open) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-black/40",
                onClick: ()=>setOpen(false)
            }, void 0, false, {
                fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "absolute right-0 top-0 h-full w-[380px] max-w-[92vw] bg-white shadow-xl p-6 flex flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-center mb-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-display text-2xl",
                                children: "Your Bag"
                            }, void 0, false, {
                                fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                lineNumber: 11,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setOpen(false),
                                children: "✕"
                            }, void 0, false, {
                                fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                lineNumber: 12,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                        lineNumber: 10,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 overflow-auto space-y-3",
                        children: [
                            items.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-neutral-500",
                                children: "Your cart is empty."
                            }, void 0, false, {
                                fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                lineNumber: 15,
                                columnNumber: 34
                            }, this),
                            items.map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between text-sm border-b pb-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "font-medium",
                                                    children: i.name
                                                }, void 0, false, {
                                                    fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                                    lineNumber: 18,
                                                    columnNumber: 20
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-neutral-500",
                                                    children: [
                                                        "Qty ",
                                                        i.qty
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                                    lineNumber: 18,
                                                    columnNumber: 63
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                            lineNumber: 18,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-right",
                                            children: [
                                                "KSh ",
                                                i.price * i.qty,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                    fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                                    lineNumber: 19,
                                                    columnNumber: 64
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>remove(i.id),
                                                    className: "text-xs text-plum underline",
                                                    children: "Remove"
                                                }, void 0, false, {
                                                    fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                                    lineNumber: 20,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                            lineNumber: 19,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, i.id, true, {
                                    fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                    lineNumber: 17,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                        lineNumber: 14,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t pt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between font-semibold mb-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Total"
                                    }, void 0, false, {
                                        fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                        lineNumber: 26,
                                        columnNumber: 68
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "KSh ",
                                            total().toLocaleString()
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                        lineNumber: 26,
                                        columnNumber: 86
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                lineNumber: 26,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "w-full bg-plum text-white rounded-full py-3",
                                children: "Checkout – M-Pesa"
                            }, void 0, false, {
                                fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                lineNumber: 27,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[11px] text-neutral-500 mt-2 text-center",
                                children: "M-Pesa / Card on delivery. Countrywide shipping."
                            }, void 0, false, {
                                fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                                lineNumber: 28,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/wa-elijah-Beautyshop/components/CartDrawer.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
}),
"[project]/wa-elijah-Beautyshop/lib/data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/lib/data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$cart$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/lib/cart.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const cats = [
    "all",
    "haircare",
    "makeup",
    "bundles",
    "tools"
];
function ProductGrid() {
    const [cat, setCat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("all");
    const add = (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$cart$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCart"])((s)=>s.add);
    const list = cat === "all" ? __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"] : __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"].filter((p)=>p.category === cat);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "shop",
        className: "bg-white border-y border-black/5",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-6xl mx-auto px-6 py-20",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap justify-between items-end mb-6 gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "font-display text-4xl text-plum",
                            children: "Beauty Shop"
                        }, void 0, false, {
                            fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                            lineNumber: 15,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2 text-sm flex-wrap",
                            children: cats.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setCat(c),
                                    className: `px-3 py-1.5 rounded-full border ${cat === c ? 'bg-plum text-white border-plum' : 'border-black/15'}`,
                                    children: c
                                }, c, false, {
                                    fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                                    lineNumber: 18,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                            lineNumber: 16,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                    lineNumber: 14,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6",
                    children: list.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-2xl overflow-hidden border border-black/5 bg-cream",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: `/shop/${p.slug || p.id}`,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: p.image,
                                        alt: p.name,
                                        className: "h-56 w-full object-cover"
                                    }, void 0, false, {
                                        fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                                        lineNumber: 25,
                                        columnNumber: 54
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                                    lineNumber: 25,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: `/shop/${p.slug || p.id}`,
                                            className: "font-medium hover:underline",
                                            children: p.name
                                        }, void 0, false, {
                                            fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                                            lineNumber: 27,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-sm text-neutral-600",
                                            children: p.description
                                        }, void 0, false, {
                                            fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                                            lineNumber: 28,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between items-center mt-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold",
                                                    children: [
                                                        "KSh ",
                                                        p.price.toLocaleString()
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                                                    lineNumber: 30,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>add(p),
                                                    className: "px-3 py-1.5 rounded-full bg-charcoal text-white text-sm",
                                                    children: "Add"
                                                }, void 0, false, {
                                                    fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                                                    lineNumber: 31,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                                            lineNumber: 29,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                                    lineNumber: 26,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, p.id, true, {
                            fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                            lineNumber: 24,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
            lineNumber: 13,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/wa-elijah-Beautyshop/components/ProductGrid.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),
"[project]/wa-elijah-Beautyshop/components/BookingForm.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BookingForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/wa-elijah-Beautyshop/lib/data.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
function BookingForm() {
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [phone, setPhone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [service, setService] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["services"][0].name);
    const [date, setDate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const buildMessage = ()=>{
        return `Hi WaElijah Beauty! I'd like to book:
Name: ${name}
Service: ${service}
Date: ${date}
My WhatsApp: ${phone}`;
    };
    const handleSubmit = async (e)=>{
        e.preventDefault();
        // 1. Log booking to our API (for WhatsApp Cloud API later)
        try {
            await fetch("/api/book", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    phone,
                    service,
                    date
                })
            });
        } catch  {}
        // 2. Open WhatsApp with prefilled message
        const msg = encodeURIComponent(buildMessage());
        window.open(`https://wa.me/${__TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WHATSAPP_NUMBER"]}?text=${msg}`, "_blank");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: handleSubmit,
        className: "bg-cream rounded-2xl p-6 border border-black/5 space-y-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                required: true,
                placeholder: "Full name",
                value: name,
                onChange: (e)=>setName(e.target.value),
                className: "w-full rounded-xl border border-black/10 px-3 py-2 bg-white"
            }, void 0, false, {
                fileName: "[project]/wa-elijah-Beautyshop/components/BookingForm.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                required: true,
                placeholder: "WhatsApp / Phone",
                value: phone,
                onChange: (e)=>setPhone(e.target.value),
                className: "w-full rounded-xl border border-black/10 px-3 py-2 bg-white"
            }, void 0, false, {
                fileName: "[project]/wa-elijah-Beautyshop/components/BookingForm.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                value: service,
                onChange: (e)=>setService(e.target.value),
                className: "w-full rounded-xl border border-black/10 px-3 py-2 bg-white",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["services"].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        children: [
                            s.name,
                            " – KSh ",
                            s.priceFrom.toLocaleString(),
                            "+"
                        ]
                    }, s.id, true, {
                        fileName: "[project]/wa-elijah-Beautyshop/components/BookingForm.tsx",
                        lineNumber: 39,
                        columnNumber: 28
                    }, this))
            }, void 0, false, {
                fileName: "[project]/wa-elijah-Beautyshop/components/BookingForm.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "date",
                required: true,
                value: date,
                onChange: (e)=>setDate(e.target.value),
                className: "w-full rounded-xl border border-black/10 px-3 py-2 bg-white"
            }, void 0, false, {
                fileName: "[project]/wa-elijah-Beautyshop/components/BookingForm.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "w-full bg-plum text-white rounded-full py-3",
                children: "Send via WhatsApp"
            }, void 0, false, {
                fileName: "[project]/wa-elijah-Beautyshop/components/BookingForm.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$wa$2d$elijah$2d$Beautyshop$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[11px] text-neutral-500 text-center",
                children: "Opens WhatsApp to +254 721 923 921"
            }, void 0, false, {
                fileName: "[project]/wa-elijah-Beautyshop/components/BookingForm.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/wa-elijah-Beautyshop/components/BookingForm.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=wa-elijah-Beautyshop_e1d6eee9._.js.map