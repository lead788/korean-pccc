'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestPccc: { path: "/rest/req_pccc", method: "POST" },
	getPccc: { path: "/rest/get_pccc", method: "POST" },
};

/** 개인통관고유부호 조회 요청 */
function requestPccc(input, options) {
	return request(OPS.requestPccc, input, options);
}

/** 개인통관고유부호 결과 조회 */
function getPccc(input, options) {
	return request(OPS.getPccc, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPccc(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPccc({ tx_id: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestPccc: bind(requestPccc),
		getPccc: bind(getPccc),
		waitForPccc: function (id, options) { return waitForPccc(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestPccc;
module.exports.default = requestPccc;
Object.assign(module.exports, { requestPccc, getPccc, waitForPccc, createClient, ApickError });
