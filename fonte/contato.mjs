// Copia site/ para dist/ e põe o e-mail de contato nas páginas.
// O e-mail vem da variável EMAIL_CONTATO (Vercel > Settings > Environment Variables). Sem ela, o site sai só com o WhatsApp.
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
const email = (process.env.EMAIL_CONTATO || "").trim();
if (email && !/^[^\s@<>"&]+@[^\s@<>"&]+$/.test(email)) throw new Error("EMAIL_CONTATO não parece um e-mail");
rmSync("dist", { recursive: true, force: true });
cpSync("site", "dist", { recursive: true });
for (const f of readdirSync("dist", { recursive: true }).filter((f) => f.endsWith(".html"))) {
  const t = readFileSync(`dist/${f}`, "utf8");
  writeFileSync(`dist/${f}`, email
    ? t.replace(/<!--\/?email-->/g, "").replaceAll("{{EMAIL}}", email)
    : t.replace(/<!--email-->[\s\S]*?<!--\/email-->/g, "").replace(/ (ou e-mail|or email|o correo)\./g, ".").replace(/(Mensagem pronta)\. Por onde quer enviar\?|(Message ready)\. How do you want to send it\?|(Mensaje listo)\. ¿Por dónde quieres enviarlo\?/g, (_, a, b, c) => (a || b || c) + "."));
}
console.log(email ? "site com e-mail" : "site sem e-mail");
