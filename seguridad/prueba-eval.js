// Script de la propia web (permitido por la CSP) que intenta usar eval: la CSP debe impedirlo.
window.__evalResult = {};
try { eval("1+1"); window.__evalResult.eval = "EJECUTADO"; } catch (e) { window.__evalResult.eval = "bloqueado: " + e.name; }
try { new Function("return 1")(); window.__evalResult.fn = "EJECUTADO"; } catch (e) { window.__evalResult.fn = "bloqueado: " + e.name; }
try { setTimeout("window.__evalResult.timeout='EJECUTADO'", 0); } catch (e) { window.__evalResult.timeout = "bloqueado: " + e.name; }
try { const d = document.createElement("div"); d.innerHTML = "<b>x</b>"; window.__evalResult.innerHTML = "EJECUTADO"; } catch (e) { window.__evalResult.innerHTML = "bloqueado: " + e.name; }
try { const s = document.createElement("script"); s.src = "/assets/x.js"; window.__evalResult.scriptSrc = "EJECUTADO"; } catch (e) { window.__evalResult.scriptSrc = "bloqueado: " + e.name; }
