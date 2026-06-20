"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const database_js_1 = __importDefault(require("./config/database.js"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const auth_routes_js_1 = __importDefault(require("./modules/auth/auth.routes.js"));
const cors_1 = __importDefault(require("cors"));
(0, database_js_1.default)();
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
}));
app.use('/api/auth', auth_routes_js_1.default);
const PORT = process.env.PORT || 5174;
app.listen(PORT, () => {
    console.log(`server running on the port number ${PORT}`);
});
//# sourceMappingURL=server.js.map