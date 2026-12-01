module.exports = [
"[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("@prisma/client-2c3a283f134fdcb6", () => require("@prisma/client-2c3a283f134fdcb6"));

module.exports = mod;
}),
"[project]/.next-internal/server/app/checkout/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/actions/checkout.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "40c60eda4a98f5264673284d8dbac5e432b98e984a",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2f$checkout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["placeOrder"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$checkout$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$app$2f$actions$2f$checkout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/checkout/page/actions.js { ACTIONS_MODULE0 => "[project]/app/actions/checkout.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2f$checkout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/actions/checkout.ts [app-rsc] (ecmascript)");
}),
"[project]/.next-internal/server/app/checkout/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/actions/checkout.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2f$checkout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/actions/checkout.ts [app-rsc] (ecmascript)");
;
}),
"[project]/app/actions/checkout.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"40c60eda4a98f5264673284d8dbac5e432b98e984a":{"name":"placeOrder"}},"app/actions/checkout.ts",""] */ __turbopack_context__.s([
    "placeOrder",
    ()=>placeOrder
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
async function placeOrder(input) {
    try {
        const { customerName, customerPhone, customerEmail, shippingAddress, city, postalCode, orderNotes, paymentMethod = "COD", items } = input;
        // 1. Validation
        if (!customerName || customerName.trim().length < 2) {
            return {
                success: false,
                error: "Please enter your full name."
            };
        }
        const cleanPhone = customerPhone?.replace(/\s+/g, "").trim();
        if (!cleanPhone || cleanPhone.length < 10) {
            return {
                success: false,
                error: "Please enter a valid active mobile or WhatsApp number (e.g. 0300 1234567)."
            };
        }
        if (!shippingAddress || shippingAddress.trim().length < 6) {
            return {
                success: false,
                error: "Please enter a complete delivery address (House / Flat, Street, Area)."
            };
        }
        if (!city || city.trim().length < 2) {
            return {
                success: false,
                error: "Please select or enter your destination city."
            };
        }
        if (!items || items.length === 0) {
            return {
                success: false,
                error: "Your shopping bag is empty. Please add items before checking out."
            };
        }
        // 2. Financial calculation
        const subtotal = items.reduce((sum, item)=>sum + Number(item.price) * Math.max(1, item.quantity), 0);
        const shippingFee = 199; // Standard nationwide delivery charges
        const totalAmount = subtotal + shippingFee;
        // 3. Generate unique order number (e.g. ZM-8492)
        const randomSuffix = Math.floor(1000 + Math.random() * 9000);
        const orderNumber = `ZM-${randomSuffix}`;
        // 4. Create Order in Neon Database via Prisma with retry wrapper
        const order = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["withDbRetry"])(async ()=>{
            return await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].order.create({
                data: {
                    orderNumber,
                    customerName: customerName.trim(),
                    customerPhone: cleanPhone,
                    customerEmail: customerEmail?.trim() || null,
                    shippingAddress: shippingAddress.trim(),
                    city: city.trim(),
                    postalCode: postalCode?.trim() || null,
                    orderNotes: orderNotes?.trim() || null,
                    subtotal,
                    shippingFee,
                    totalAmount,
                    paymentMethod: paymentMethod === "WHATSAPP" ? "WHATSAPP" : "COD",
                    orderStatus: "PENDING",
                    items: {
                        create: items.map((item)=>({
                                productId: item.productId || null,
                                productName: item.name || item.productName || "Product",
                                price: item.price,
                                quantity: Math.max(1, item.quantity),
                                imageUrl: item.imageUrl || null,
                                variantInfo: item.variantInfo || null
                            }))
                    }
                },
                include: {
                    items: true
                }
            });
        });
        // 5. Decrement inventory counts for linked products (best effort)
        for (const item of items){
            if (item.productId) {
                try {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].product.update({
                        where: {
                            id: item.productId
                        },
                        data: {
                            stockQuantity: {
                                decrement: Math.max(1, item.quantity)
                            }
                        }
                    });
                } catch (e) {
                    // If stock decrement fails (e.g. product was deleted), log and continue
                    console.warn("[Checkout] Stock decrement notice:", e);
                }
            }
        }
        return {
            success: true,
            orderNumber: order.orderNumber,
            orderId: order.id
        };
    } catch (err) {
        console.error("[Checkout Server Action Error]:", err?.message || err);
        return {
            success: false,
            error: err?.message || "Could not place your order right now. Please check your details or contact us on WhatsApp."
        };
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    placeOrder
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(placeOrder, "40c60eda4a98f5264673284d8dbac5e432b98e984a", null);
}),
"[project]/lib/prisma.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "prisma",
    ()=>prisma,
    "withDbRetry",
    ()=>withDbRetry
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
;
const globalForPrisma = globalThis;
const prisma = globalForPrisma.prisma ?? new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["PrismaClient"]({
    log: ("TURBOPACK compile-time truthy", 1) ? [
        "warn",
        "error"
    ] : "TURBOPACK unreachable"
});
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prisma = prisma;
async function withDbRetry(fn, retries = 2, delayMs = 1500) {
    let attempt = 0;
    while(attempt <= retries){
        try {
            return await fn();
        } catch (err) {
            attempt++;
            const isConnectionError = err?.message?.includes("Can't reach database server") || err?.message?.includes("connection pool") || err?.message?.includes("Connection refused") || err?.message?.includes("Closed connection") || err?.message?.includes("Connection terminated");
            if (attempt <= retries && isConnectionError) {
                console.warn(`[Neon Serverless] Wake-up in progress. Retrying in ${delayMs}ms (attempt ${attempt}/${retries})...`);
                await new Promise((resolve)=>setTimeout(resolve, delayMs));
                continue;
            }
            throw err;
        }
    }
    throw new Error("Database operation failed after retries.");
}
}),
"[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

// This function ensures that all the exported values are valid server actions,
// during the runtime. By definition all actions are required to be async
// functions, but here we can only check that they are functions.
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ensureServerEntryExports", {
    enumerable: true,
    get: function() {
        return ensureServerEntryExports;
    }
});
function ensureServerEntryExports(actions) {
    for(let i = 0; i < actions.length; i++){
        const action = actions[i];
        if (typeof action !== 'function') {
            throw new Error(`A "use server" file can only export async functions, found ${typeof action}.\nRead more: https://nextjs.org/docs/messages/invalid-use-server-value`);
        }
    }
}
}),
"[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/* eslint-disable import/no-extraneous-dependencies */ Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "registerServerReference", {
    enumerable: true,
    get: function() {
        return _server.registerServerReference;
    }
});
const _server = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0czut9hvypifx._.js.map