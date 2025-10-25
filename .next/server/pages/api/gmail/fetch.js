"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/api/gmail/fetch";
exports.ids = ["pages/api/gmail/fetch"];
exports.modules = {

/***/ "next-auth/react":
/*!**********************************!*\
  !*** external "next-auth/react" ***!
  \**********************************/
/***/ ((module) => {

module.exports = require("next-auth/react");

/***/ }),

/***/ "axios":
/*!************************!*\
  !*** external "axios" ***!
  \************************/
/***/ ((module) => {

module.exports = import("axios");;

/***/ }),

/***/ "(api)/./pages/api/gmail/fetch.js":
/*!**********************************!*\
  !*** ./pages/api/gmail/fetch.js ***!
  \**********************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ handler)\n/* harmony export */ });\n/* harmony import */ var next_auth_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next-auth/react */ \"next-auth/react\");\n/* harmony import */ var next_auth_react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_auth_react__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! axios */ \"axios\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([axios__WEBPACK_IMPORTED_MODULE_1__]);\naxios__WEBPACK_IMPORTED_MODULE_1__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\nasync function getMessageDetails(accessToken, msgId) {\n    const url = `https://gmail.googleapis.com/gmail/v1/users/me/messages/${msgId}?format=full`;\n    const res = await axios__WEBPACK_IMPORTED_MODULE_1__[\"default\"].get(url, {\n        headers: {\n            Authorization: `Bearer ${accessToken}`\n        }\n    });\n    const data = res.data;\n    const headers = (data.payload?.headers || []).reduce((acc, h)=>{\n        acc[h.name] = h.value;\n        return acc;\n    }, {});\n    const snippet = data.snippet;\n    let body = \"\";\n    const parts = data.payload?.parts || [];\n    if (!parts.length && data.payload?.body?.data) body = Buffer.from(data.payload.body.data, \"base64\").toString(\"utf8\");\n    else {\n        const part = parts.find((p)=>p.mimeType === \"text/plain\") || parts[0];\n        if (part?.body?.data) body = Buffer.from(part.body.data, \"base64\").toString(\"utf8\");\n    }\n    return {\n        id: data.id,\n        threadId: data.threadId,\n        subject: headers[\"Subject\"] || \"\",\n        from: headers[\"From\"] || headers[\"From\"],\n        snippet,\n        body\n    };\n}\nasync function handler(req, res) {\n    const session = await (0,next_auth_react__WEBPACK_IMPORTED_MODULE_0__.getSession)({\n        req\n    });\n    if (!session) return res.status(401).send(\"Not authenticated\");\n    const accessToken = session.accessToken;\n    const max = Number(req.query.max || 15);\n    try {\n        const listUrl = `https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=${max}&q=`;\n        const listResp = await axios__WEBPACK_IMPORTED_MODULE_1__[\"default\"].get(listUrl, {\n            headers: {\n                Authorization: `Bearer ${accessToken}`\n            }\n        });\n        const messages = listResp.data.messages || [];\n        const details = await Promise.all(messages.map((m)=>getMessageDetails(accessToken, m.id)));\n        res.json(details);\n    } catch (err) {\n        console.error(err.response?.data || err.message);\n        res.status(500).send(\"Failed to fetch emails\");\n    }\n}\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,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Z2VzL2FwaS9nbWFpbC9mZXRjaC5qcz9jNDkxIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGdldFNlc3Npb24gfSBmcm9tICduZXh0LWF1dGgvcmVhY3QnXG5pbXBvcnQgYXhpb3MgZnJvbSAnYXhpb3MnXG5cbmFzeW5jIGZ1bmN0aW9uIGdldE1lc3NhZ2VEZXRhaWxzKGFjY2Vzc1Rva2VuLCBtc2dJZCkge1xuICBjb25zdCB1cmwgPSBgaHR0cHM6Ly9nbWFpbC5nb29nbGVhcGlzLmNvbS9nbWFpbC92MS91c2Vycy9tZS9tZXNzYWdlcy8ke21zZ0lkfT9mb3JtYXQ9ZnVsbGBcbiAgY29uc3QgcmVzID0gYXdhaXQgYXhpb3MuZ2V0KHVybCwgeyBoZWFkZXJzOiB7IEF1dGhvcml6YXRpb246IGBCZWFyZXIgJHthY2Nlc3NUb2tlbn1gIH0gfSlcbiAgY29uc3QgZGF0YSA9IHJlcy5kYXRhXG4gIGNvbnN0IGhlYWRlcnMgPSAoZGF0YS5wYXlsb2FkPy5oZWFkZXJzIHx8IFtdKS5yZWR1Y2UoKGFjYywgaCkgPT4geyBhY2NbaC5uYW1lXSA9IGgudmFsdWU7IHJldHVybiBhY2MgfSwge30pXG4gIGNvbnN0IHNuaXBwZXQgPSBkYXRhLnNuaXBwZXRcbiAgbGV0IGJvZHkgPSAnJ1xuICBjb25zdCBwYXJ0cyA9IGRhdGEucGF5bG9hZD8ucGFydHMgfHwgW11cbiAgaWYgKCFwYXJ0cy5sZW5ndGggJiYgZGF0YS5wYXlsb2FkPy5ib2R5Py5kYXRhKSBib2R5ID0gQnVmZmVyLmZyb20oZGF0YS5wYXlsb2FkLmJvZHkuZGF0YSwgJ2Jhc2U2NCcpLnRvU3RyaW5nKCd1dGY4JylcbiAgZWxzZSB7XG4gICAgY29uc3QgcGFydCA9IHBhcnRzLmZpbmQocCA9PiBwLm1pbWVUeXBlID09PSAndGV4dC9wbGFpbicpIHx8IHBhcnRzWzBdXG4gICAgaWYgKHBhcnQ/LmJvZHk/LmRhdGEpIGJvZHkgPSBCdWZmZXIuZnJvbShwYXJ0LmJvZHkuZGF0YSwgJ2Jhc2U2NCcpLnRvU3RyaW5nKCd1dGY4JylcbiAgfVxuICByZXR1cm4ge1xuICAgIGlkOiBkYXRhLmlkLFxuICAgIHRocmVhZElkOiBkYXRhLnRocmVhZElkLFxuICAgIHN1YmplY3Q6IGhlYWRlcnNbJ1N1YmplY3QnXSB8fCAnJyxcbiAgICBmcm9tOiBoZWFkZXJzWydGcm9tJ10gfHwgaGVhZGVyc1snRnJvbSddLFxuICAgIHNuaXBwZXQsXG4gICAgYm9keVxuICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IGFzeW5jIGZ1bmN0aW9uIGhhbmRsZXIocmVxLCByZXMpIHtcbiAgY29uc3Qgc2Vzc2lvbiA9IGF3YWl0IGdldFNlc3Npb24oeyByZXEgfSlcbiAgaWYgKCFzZXNzaW9uKSByZXR1cm4gcmVzLnN0YXR1cyg0MDEpLnNlbmQoJ05vdCBhdXRoZW50aWNhdGVkJylcbiAgY29uc3QgYWNjZXNzVG9rZW4gPSBzZXNzaW9uLmFjY2Vzc1Rva2VuXG4gIGNvbnN0IG1heCA9IE51bWJlcihyZXEucXVlcnkubWF4IHx8IDE1KVxuXG4gIHRyeSB7XG4gICAgY29uc3QgbGlzdFVybCA9IGBodHRwczovL2dtYWlsLmdvb2dsZWFwaXMuY29tL2dtYWlsL3YxL3VzZXJzL21lL21lc3NhZ2VzP21heFJlc3VsdHM9JHttYXh9JnE9YFxuICAgIGNvbnN0IGxpc3RSZXNwID0gYXdhaXQgYXhpb3MuZ2V0KGxpc3RVcmwsIHsgaGVhZGVyczogeyBBdXRob3JpemF0aW9uOiBgQmVhcmVyICR7YWNjZXNzVG9rZW59YCB9IH0pXG4gICAgY29uc3QgbWVzc2FnZXMgPSBsaXN0UmVzcC5kYXRhLm1lc3NhZ2VzIHx8IFtdXG4gICAgY29uc3QgZGV0YWlscyA9IGF3YWl0IFByb21pc2UuYWxsKG1lc3NhZ2VzLm1hcChtID0+IGdldE1lc3NhZ2VEZXRhaWxzKGFjY2Vzc1Rva2VuLCBtLmlkKSkpXG4gICAgcmVzLmpzb24oZGV0YWlscylcbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgY29uc29sZS5lcnJvcihlcnIucmVzcG9uc2U/LmRhdGEgfHwgZXJyLm1lc3NhZ2UpXG4gICAgcmVzLnN0YXR1cyg1MDApLnNlbmQoJ0ZhaWxlZCB0byBmZXRjaCBlbWFpbHMnKVxuICB9XG59XG4iXSwibmFtZXMiOlsiZ2V0U2Vzc2lvbiIsImF4aW9zIiwiZ2V0TWVzc2FnZURldGFpbHMiLCJhY2Nlc3NUb2tlbiIsIm1zZ0lkIiwidXJsIiwicmVzIiwiZ2V0IiwiaGVhZGVycyIsIkF1dGhvcml6YXRpb24iLCJkYXRhIiwicGF5bG9hZCIsInJlZHVjZSIsImFjYyIsImgiLCJuYW1lIiwidmFsdWUiLCJzbmlwcGV0IiwiYm9keSIsInBhcnRzIiwibGVuZ3RoIiwiQnVmZmVyIiwiZnJvbSIsInRvU3RyaW5nIiwicGFydCIsImZpbmQiLCJwIiwibWltZVR5cGUiLCJpZCIsInRocmVhZElkIiwic3ViamVjdCIsImhhbmRsZXIiLCJyZXEiLCJzZXNzaW9uIiwic3RhdHVzIiwic2VuZCIsIm1heCIsIk51bWJlciIsInF1ZXJ5IiwibGlzdFVybCIsImxpc3RSZXNwIiwibWVzc2FnZXMiLCJkZXRhaWxzIiwiUHJvbWlzZSIsImFsbCIsIm1hcCIsIm0iLCJqc29uIiwiZXJyIiwiY29uc29sZSIsImVycm9yIiwicmVzcG9uc2UiLCJtZXNzYWdlIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(api)/./pages/api/gmail/fetch.js\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("(api)/./pages/api/gmail/fetch.js"));
module.exports = __webpack_exports__;

})();