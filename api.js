(function (global) {
  "use strict";
  const config = global.JK_HEART_CONFIG || {};
  const endpoint = String(config.apiUrl || "").trim();
  const pending = new Map();

  function requestId() {
    return global.crypto && crypto.randomUUID ? crypto.randomUUID() :
      Date.now().toString(36) + Math.random().toString(36).slice(2);
  }

  function cleanup(id, entry) {
    clearTimeout(entry.timer);
    global.removeEventListener("message", entry.listener);
    entry.form.remove();
    entry.frame.remove();
    pending.delete(id);
  }

  function call(method, args, token) {
    return new Promise((resolve, reject) => {
      if (!endpoint) return reject(new Error("Apps Script API 網址尚未設定。"));
      if (!/^https:\/\/script\.google\.com\/(?:a\/macros\/mail\.jkes\.tc\.edu\.tw\/)?(?:macros\/)?s\/[^/]+\/exec(?:\?.*)?$/.test(endpoint))
        return reject(new Error("Apps Script API 網址格式不正確。"));

      const id = requestId();
      const frame = document.createElement("iframe");
      frame.name = "jk-heart-" + id;
      frame.title = "Apps Script API response";
      frame.setAttribute("aria-hidden", "true");
      frame.style.cssText = "position:absolute;width:1px;height:1px;border:0;opacity:0;pointer-events:none";

      const form = document.createElement("form");
      form.method = "POST";
      form.action = endpoint;
      form.target = frame.name;
      form.acceptCharset = "UTF-8";
      form.style.display = "none";
      const payload = {requestId:id, method:String(method), args:Array.isArray(args)?args:[], token:String(token||"")};
      const field = document.createElement("input");
      field.type = "hidden"; field.name = "payload"; field.value = JSON.stringify(payload);
      form.appendChild(field);

      const entry = {frame,form,timer:null,listener:null};
      entry.listener = function (event) {
        const data = event.data;
        if (!(event.origin === "null" || /^https:\/\/(?:[a-z0-9-]+-)?script\.googleusercontent\.com$/i.test(event.origin)) || !data || data.channel !== "jk-heart-api" || data.requestId !== id) return;
        cleanup(id,entry);
        if (data.ok) resolve(data.result); else reject(new Error(data.error || "Apps Script API 請求失敗。"));
      };
      entry.timer = setTimeout(() => {
        cleanup(id,entry);
        reject(new Error("Apps Script 60 秒內沒有回覆。請確認已部署後端版本，並登入校內 Google 帳號。"));
      },60000);
      pending.set(id,entry);
      global.addEventListener("message",entry.listener);
      document.body.append(frame,form);
      try { form.submit(); } catch (error) { cleanup(id,entry); reject(error); }
    });
  }

  global.JKApi = Object.freeze({call});
})(window);
